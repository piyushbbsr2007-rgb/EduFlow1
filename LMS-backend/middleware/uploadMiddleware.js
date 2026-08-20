const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure upload folders exist
const createDirIfNotExist = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const baseUploadDir = path.join(__dirname, '../uploads');
createDirIfNotExist(path.join(baseUploadDir, 'materials'));
createDirIfNotExist(path.join(baseUploadDir, 'submissions'));
createDirIfNotExist(path.join(baseUploadDir, 'thumbnails'));
createDirIfNotExist(path.join(baseUploadDir, 'videos'));
createDirIfNotExist(path.join(baseUploadDir, 'avatars'));

// Storage engine config generator
const getStorage = (subFolder) => {
  return multer.diskStorage({
    destination: function (req, file, cb) {
      const dest = path.join(baseUploadDir, subFolder);
      createDirIfNotExist(dest);
      cb(null, dest);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const ext = path.extname(file.originalname);
      cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
    },
  });
};

// Document & Material upload filter
const materialFilter = (req, file, cb) => {
  const allowed = /pdf|doc|docx|ppt|pptx|xls|xlsx|txt|zip|rar|jpg|jpeg|png/;
  const ext = path.extname(file.originalname).toLowerCase().replace('.', '');
  if (allowed.test(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid document format. Allowed: pdf, doc, docx, ppt, pptx, zip, txt, images.'));
  }
};

// Image filter
const imageFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|gif/;
  const ext = path.extname(file.originalname).toLowerCase().replace('.', '');
  if (allowed.test(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only image files (jpeg, jpg, png, webp) are allowed'));
  }
};

// Video filter
const videoFilter = (req, file, cb) => {
  const allowed = /mp4|webm|mkv|avi|mov/;
  const ext = path.extname(file.originalname).toLowerCase().replace('.', '');
  if (allowed.test(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only video files (mp4, webm, mkv, mov) are allowed'));
  }
};

exports.uploadMaterial = multer({
  storage: getStorage('materials'),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB
  fileFilter: materialFilter,
});

exports.uploadSubmission = multer({
  storage: getStorage('submissions'),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB
  fileFilter: materialFilter,
});

exports.uploadThumbnail = multer({
  storage: getStorage('thumbnails'),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: imageFilter,
});

exports.uploadVideo = multer({
  storage: getStorage('videos'),
  limits: { fileSize: 200 * 1024 * 1024 }, // 200 MB
  fileFilter: videoFilter,
});

exports.uploadAvatar = multer({
  storage: getStorage('avatars'),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: imageFilter,
});
