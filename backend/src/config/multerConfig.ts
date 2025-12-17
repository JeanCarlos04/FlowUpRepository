import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const URL = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../uploads"
);

const handleMulter = multer.diskStorage({
  destination(req, file, callback) {
    callback(null, URL);
  },

  filename(req, file, callback) {
    callback(null, file.originalname);
  },
});

export const upload = multer({ storage: handleMulter });
