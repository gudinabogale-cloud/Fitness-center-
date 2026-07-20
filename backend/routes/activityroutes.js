const express = require("express");

const router = express.Router();

const activityController = require("../controllers/activityController");
router.put("/:id", activityController.updateActivity);

router.delete("/:id", activityController.deleteActivity);

router.get("/", activityController.getActivities);

router.post("/", activityController.addActivity);

module.exports = router;