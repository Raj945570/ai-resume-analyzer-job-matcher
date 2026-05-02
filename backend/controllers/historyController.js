const Analysis = require('../models/Analysis');
const JobMatch = require('../models/JobMatch');

const saveAnalysis = async (req, res) => {
  try {
    const { userId, resumeName, score, skills, missingSkills, suggestions } = req.body;
    
    if (!userId || !resumeName) {
      return res.status(400).json({ error: 'userId and resumeName are required.' });
    }

    const newAnalysis = new Analysis({
      userId,
      resumeName,
      score,
      skills,
      missingSkills,
      suggestions
    });

    await newAnalysis.save();
    res.status(201).json({ message: 'Analysis saved successfully', data: newAnalysis });
  } catch (error) {
    console.error('Error saving analysis:', error);
    res.status(500).json({ error: 'Failed to save analysis' });
  }
};

const getAnalysisHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    const history = await Analysis.find({ userId }).sort({ createdAt: -1 }); // Newest first
    res.status(200).json(history);
  } catch (error) {
    console.error('Error fetching analysis history:', error);
    res.status(500).json({ error: 'Failed to fetch analysis history' });
  }
};

const saveJobMatch = async (req, res) => {
  try {
    const { userId, jobTitle, matchScore, matchedSkills, missingSkills, insights } = req.body;
    
    if (!userId || !jobTitle) {
      return res.status(400).json({ error: 'userId and jobTitle are required.' });
    }

    const newMatch = new JobMatch({
      userId,
      jobTitle,
      matchScore,
      matchedSkills,
      missingSkills,
      insights
    });

    await newMatch.save();
    res.status(201).json({ message: 'Job match saved successfully', data: newMatch });
  } catch (error) {
    console.error('Error saving job match:', error);
    res.status(500).json({ error: 'Failed to save job match' });
  }
};

const getJobMatchHistory = async (req, res) => {
  try {
    const { userId } = req.params;
    const history = await JobMatch.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(history);
  } catch (error) {
    console.error('Error fetching job match history:', error);
    res.status(500).json({ error: 'Failed to fetch job match history' });
  }
};

module.exports = {
  saveAnalysis,
  getAnalysisHistory,
  saveJobMatch,
  getJobMatchHistory
};
