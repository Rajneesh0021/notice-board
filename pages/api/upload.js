import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  // Ensure upload directory exists
  const uploadDir = path.join(process.cwd(), 'public', 'uploads');
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const form = formidable({
    uploadDir,
    keepExtensions: true,
    maxFileSize: 10 * 1024 * 1024, // 10MB
    filename: (name, ext, part, form) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const originalExt = part.originalFilename ? path.extname(part.originalFilename) : '';
      return `${part.name || 'file'}-${uniqueSuffix}${originalExt || ext}`;
    }
  });

  return new Promise((resolve) => {
    form.parse(req, (err, fields, files) => {
      if (err) {
        console.error('Error parsing files:', err);
        res.status(500).json({ error: 'Error uploading file.' });
        return resolve();
      }

      const file = files.file || files.image;
      if (!file) {
        res.status(400).json({ error: 'No file uploaded.' });
        return resolve();
      }

      const uploadedFile = Array.isArray(file) ? file[0] : file;
      if (!uploadedFile || !uploadedFile.newFilename) {
        res.status(400).json({ error: 'No file uploaded.' });
        return resolve();
      }

      const fileUrl = `/uploads/${uploadedFile.newFilename}`;
      res.status(200).json({ url: fileUrl });
      return resolve();
    });
  });
}
