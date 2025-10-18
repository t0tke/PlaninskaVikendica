import multer from 'multer';
import path from 'path';
import fs from 'fs';

// 📂 Kreiraj folder ako ne postoji
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ⚙️ Definiši način čuvanja fajlova
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

// 📦 Kreiraj i eksportuj multer instance
const upload = multer({ storage });
export default upload;
