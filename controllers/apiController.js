const dataUtils = require('../utils/dataUtils');

const getClasses = (req, res) => {
    const classes = dataUtils.getClasses();
    res.json({
        status: 'success',
        data: classes
    });
};

const getSubjects = (req, res) => {
    const { classId } = req.params;
    const subjects = dataUtils.getSubjects(classId);
    if (subjects.length === 0) {
        return res.status(404).json({ status: 'error', message: 'No subjects found for this class' });
    }
    res.json({
        status: 'success',
        data: subjects
    });
};

const getBook = (req, res) => {
    const { classId, subject } = req.params;
    const book = dataUtils.getBook(classId, subject);
    if (!book) {
        return res.status(404).json({ status: 'error', message: 'Book not found' });
    }
    res.json({
        status: 'success',
        data: book
    });
};

const getSolutions = (req, res) => {
    const { classId, subject } = req.params;
    const solutions = dataUtils.getSolutions(classId, subject);
    if (solutions.length === 0) {
        return res.status(200).json({ status: 'coming-soon' });
    }
    res.json({
        status: 'success',
        data: solutions
    });
};

const getSolution = (req, res) => {
    const { classId, subject, chapterSlug } = req.params;
    const solution = dataUtils.getSolution(classId, subject, chapterSlug);
    if (!solution) {
        return res.status(200).json({ status: 'coming-soon' });
    }
    res.json({
        status: 'success',
        data: solution
    });
};

const getSamplePapers = (req, res) => {
    const { classId } = req.params;
    // Endpoint specifically asked for GET /api/class/10/sample-papers but generalized to classId
    const samplePapers = dataUtils.getSamplePapers(classId);
    if (samplePapers.length === 0) {
        return res.status(200).json({ status: 'coming-soon' });
    }
    res.json({
        status: 'success',
        data: samplePapers
    });
};

const getSamplePaper = (req, res) => {
    const { classId, setSlug } = req.params;
    const samplePaper = dataUtils.getSamplePaper(classId, setSlug);
    if (!samplePaper) {
        return res.status(404).json({ status: 'error', message: 'Sample paper not found' });
    }
    res.json({
        status: 'success',
        data: samplePaper
    });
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
