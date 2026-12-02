import express from "express";

import { prisma } from "../lib/prisma.js";
import { checkAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", checkAuthenticated, async (req, res) => {
  const folders = await prisma.folder.findMany({
    where: { userId: req.user.id, parentId: null },
  });
  const files = await prisma.file.findMany({
    where: { folderId: null, userId: req.user.id },
  });
  console.log("root.js: ", req.session.error);
  const errorMessage = req.session.error;
  delete req.session.error;

  res.render("index", {
    user: req.user,
    folders,
    files,
    errorMessage,
  });
});

export default router;
