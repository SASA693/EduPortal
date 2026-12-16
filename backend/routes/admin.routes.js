const router = require("express").Router();
const admin = require("../middleware/admin.middleware");
const c = require("../controller/admin.controller");

router.use(admin);
router.get("/pending-students", c.pendingStudents);
router.get("/document/:id", c.getDocument);
router.post("/approve/:id", c.approveStudent);

module.exports = router;
