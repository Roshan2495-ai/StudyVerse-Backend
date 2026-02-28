const fs = require('fs');
const path = require('path');

const dataDirectory = path.join(__dirname, '../data');

const readDataFile = (filename) => {
  try {
    const filePath = path.join(dataDirectory, filename);
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return [];
  }
};

const getClasses = () => {
  return readDataFile('classes.json');
};

const getSubjects = (classId) => {
  const subjects = readDataFile('subjects.json');
  return subjects.filter(sub => sub.classId === classId);
};

const getBook = (classId, subjectSlug) => {
  const books = readDataFile('books.json');
  return books.find(book => book.class === classId && book.subject === subjectSlug);
};

const getSolutions = (classId, subjectSlug) => {
  const solutions = readDataFile('solutions.json');
  return solutions.filter(sol => sol.class === classId && sol.subject === subjectSlug);
};

const getSolution = (classId, subjectSlug, chapterSlug) => {
  const solutions = readDataFile('solutions.json');
  return solutions.find(sol => sol.class === classId && sol.subject === subjectSlug && sol.chapterSlug === chapterSlug);
};

const getSamplePapers = (classId) => {
  const papers = readDataFile('samplePapers.json');
  return papers.filter(paper => paper.class === classId);
};

const getSamplePaper = (classId, setSlug) => {
  const papers = readDataFile('samplePapers.json');
  return papers.find(paper => paper.class === classId && paper.setSlug === setSlug);
};

module.exports = {
  getClasses,
  getSubjects,
  getBook,
  getSolutions,
  getSolution,
  getSamplePapers,
  getSamplePaper
};
