import { prisma } from "../lib/prisma.js";

export async function getBreadCrumbs(item, folders = []) {
  if (item.parentId === null || item.folderId === null) {
    return folders.reverse();
  }

  const parentFolder = await prisma.folder.findUnique({
    where: {
      id: item.parentId || item.folderId,
    },
  });
  folders.push(parentFolder);
  return getBreadCrumbs(parentFolder, folders);
}
