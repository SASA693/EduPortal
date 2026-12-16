const router = require("express").Router();
const studentController = require("../controller/student.controller");
const verifyToken = require("../middleware/auth.middleware");

// الكورسات للطالب
router.get("/courses", verifyToken, studentController.getMyCourses);

// المحاضرات
router.get("/lectures/:courseId", verifyToken, studentController.getLectures);

// الواجبات
router.get("/assignments/:lectureId", verifyToken, studentController.getAssignments);

// الامتحانات
router.get("/exams/:lectureId", verifyToken, studentController.getExams);

module.exports = router;
