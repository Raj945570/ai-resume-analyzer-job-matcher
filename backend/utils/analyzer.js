const pdfParse = require('pdf-parse');

// Predefined robust skill list for matching
const PREDEFINED_SKILLS = [
  "JavaScript", "Python", "Java", "C++", "C#", "Ruby", "PHP", "Swift", "Go", "Rust", "TypeScript",
  "React", "Angular", "Vue", "Node.js", "Express", "Django", "Flask", "Spring Boot", "Laravel",
  "MongoDB", "SQL", "MySQL", "PostgreSQL", "Redis", "Firebase", "Cassandra", "Elasticsearch",
  "AWS", "Azure", "Google Cloud", "GCP", "Docker", "Kubernetes", "Jenkins", "Git", "GitHub", "GitLab",
  "HTML", "CSS", "Tailwind CSS", "SASS", "Bootstrap",
  "Machine Learning", "AI", "Data Science", "Pandas", "NumPy", "TensorFlow", "PyTorch",
  "Agile", "Scrum", "JIRA", "REST API", "GraphQL", "Microservices"
];

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const parseAndAnalyze = async (pdfBuffer) => {
  // Extract text from PDF
  const data = await pdfParse(pdfBuffer);
  const text = data.text;
  const lowerText = text.toLowerCase();

  const foundSkills = [];
  const missingSkills = [];

  // Keyword matching
  PREDEFINED_SKILLS.forEach(skill => {
    try {
      const safeSkill = escapeRegex(skill.toLowerCase());
      // Basic boundary matching to avoid partial word matches
      const regex = new RegExp(`\\b${safeSkill}\\b`, 'g');
      
      // Since \b doesn't work well at the edge of special characters like ++ or #, 
      // we use lowerText.includes as a fallback which safely checks substring presence.
      if (regex.test(lowerText) || lowerText.includes(skill.toLowerCase())) {
        if (!foundSkills.includes(skill)) foundSkills.push(skill);
      } else {
        if (!missingSkills.includes(skill)) missingSkills.push(skill);
      }
    } catch (e) {
      console.warn(`Failed to parse regex for skill: ${skill}`, e);
    }
  });

  // Basic scoring logic
  // Max score 100. Base score 40 just for having a valid parsed resume.
  // Add 3 points per skill found, cap at 50. Add 10 points if resume length > 500 characters.
  let score = 40;
  score += Math.min(foundSkills.length * 3, 50);
  if (text.length > 500) score += 10;
  
  // Ensure score doesn't exceed 100
  score = Math.min(score, 100);

  // Pick top 3-4 missing skills randomly or from a 'highly requested' pool to suggest
  const highlyRequested = ["AWS", "Docker", "React", "Node.js", "TypeScript", "Python"];
  const suggestedMissing = missingSkills
    .filter(s => highlyRequested.includes(s))
    .slice(0, 3);
    
  if (suggestedMissing.length === 0) {
    suggestedMissing.push(...missingSkills.slice(0, 3)); // fallback
  }

  // Generate suggestions
  const suggestions = [];
  if (text.length < 500) {
    suggestions.push("Your resume is quite brief. Consider adding more details about your responsibilities.");
  }
  if (foundSkills.length < 3) {
    suggestions.push("We couldn't detect many technical skills. Ensure your skills section uses industry-standard keywords.");
  }
  if (suggestedMissing.length > 0) {
    suggestions.push(`Consider acquiring or highlighting these in-demand skills: ${suggestedMissing.join(', ')}.`);
  }
  if (!lowerText.includes("backend") && !lowerText.includes("api") && foundSkills.includes("React")) {
      suggestions.push("Since you have frontend skills, adding backend projects can make you a strong full-stack candidate.");
  }

  return {
    score: score,
    skills: foundSkills,
    missingSkills: suggestedMissing,
    suggestions: suggestions.length > 0 ? suggestions : ["Your resume looks well-structured and contains solid technical keywords."]
  };
};

module.exports = {
  parseAndAnalyze
};
