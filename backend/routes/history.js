const express = require('express');
const {
  saveAnalysis,
  getAnalysisHistory,
  saveJobMatch,
  getJobMatchHistory
} = require('../controllers/historyController');

const router = express.Router();

router.post('/save-analysis', saveAnalysis);
router.get('/analysis/:userId', getAnalysisHistory);

router.post('/save-job-match', saveJobMatch);
router.get('/job-match/:userId', getJobMatchHistory);

module.exports = router;
