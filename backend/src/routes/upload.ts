import { Request, Response, Router } from "express";
import multer, { File } from "multer";
import path from "path";

// Define una interfaz que extienda Request y agregue la propiedad 'file' con el tipo correcto de multer
interface MulterRequest extends Request {
  file: File;
}

const router = Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post(
  "/upload-image",
  upload.single("image"),
  (req: MulterRequest, res: Response) => {
    if (!req.file) {
      res.status(400).json({ error: "No file uploaded" });
      return;
    }

    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ imageUrl });
  }
);

export default router;
