const express = require('express');
const multer = require('multer');
const { analyzeResume } = require('../controllers/resumeController');

const router = express.Router();

// Configure multer to store files in 'uploads' directory
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are currently supported by the backend analyzer.'), false);
    }
  }
});

router.post('/', upload.single('resume'), analyzeResume);

module.exports = router;
