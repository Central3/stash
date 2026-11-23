import multer from "multer";

// max size limit of 5 mb
const maxSize = 5 * 1024 * 1024;
const storage = multer.memoryStorage();
export const upload = multer({
  storage: storage,
  limits: { fileSize: maxSize },
});
