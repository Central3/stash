import { prisma } from "../lib/prisma.js";
import { supabase } from "../config/supabase.js";
import { getBreadCrumbs } from "../utils/folderHelper.js";
import { validationResult, matchedData } from "express-validator";

export const createFolder = async (req, res) => {
  const folderId = req.folder?.id ?? null;
  const result = validationResult(req);
  const backURL = req.get("Referrer") || "/";

  if (!result.isEmpty()) {
    req.session.error = result.array()[0].msg;

    return req.session.save((err) => {
      if (err) return res.status(500).send(err.message);
      res.redirect(backURL);
    });
  }

  const data = matchedData(req);

  await prisma.folder.create({
    data: {
      name: data.title,
      userId: req.user.id,
      parentId: folderId,
    },
  });

  res.redirect(backURL);
};

export const renderFolder = async (req, res) => {
  const folder = req.folder;
  const parentFolders = await getBreadCrumbs(folder);
  const errorMessage = req.session.error;
  delete req.session.error;

  res.render("folder", {
    folder,
    user: req.user,
    parentFolders,
    errorMessage,
  });
};

export const deleteFolder = async (req, res) => {
  const { keep_files } = req.body;

  if (!keep_files) {
    const filePaths = await prisma.file.findMany({
      where: {
        folderId: req.folder.id,
      },
      select: {
        storagePath: true,
      },
    });
    const filesToDelete = filePaths.map((path) => path.storagePath);

    if (filesToDelete.length) {
      const { data, error } = await supabase.storage
        .from("stash_storage")
        .remove(filesToDelete);

      if (error) {
        console.error("Error deleting files: ", error);
        return;
      }
    }

    const deleteFiles = await prisma.file.deleteMany({
      where: {
        folderId: req.folder.id,
      },
    });
  }

  const deleteFolder = await prisma.folder.delete({
    where: {
      id: req.folder.id,
    },
  });

  if (deleteFolder.parentId) {
    return res.redirect(`/folders/${deleteFolder.parentId}`);
  }

  res.redirect("/");
};
