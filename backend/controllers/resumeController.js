const fs = require('fs');
const { parseAndAnalyze } = require('../utils/analyzer');

const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded or unsupported file format. Please upload a PDF.' });
    }

    // Read uploaded file using fs
    const dataBuffer = fs.readFileSync(req.file.path);
    
    // Call the analyzer utility
    const analysisResult = await parseAndAnalyze(dataBuffer);
    
    // Cleanup uploaded file
    try {
      fs.unlinkSync(req.file.path);
    } catch (cleanupError) {
      console.error('Failed to cleanup file:', cleanupError);
    }
    
    res.status(200).json(analysisResult);
  } catch (error) {
    console.error('Error analyzing resume:', error);
    // Cleanup uploaded file on error too
    if (req.file && req.file.path) {
      try { fs.unlinkSync(req.file.path); } catch (e) {}
    }
    res.status(500).json({ error: 'Failed to analyze resume. ' + error.message });
  }
};

module.exports = {
  analyzeResume
};
