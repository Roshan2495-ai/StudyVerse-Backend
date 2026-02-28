const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

router.get('/classes', apiController.getClasses);
router.get('/class/:classId/subjects', apiController.getSubjects);
router.get('/class/:classId/:subject/book', apiController.getBook);
router.get('/class/:classId/:subject/solutions', apiController.getSolutions);
router.get('/class/:classId/:subject/solution/:chapterSlug', apiController.getSolution);
router.get('/class/:classId/sample-papers', apiController.getSamplePapers);
router.get('/class/:classId/sample-paper/:setSlug', apiController.getSamplePaper);

module.exports = router;
