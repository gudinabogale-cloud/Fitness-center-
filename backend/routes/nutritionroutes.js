const express = require("express");

const router = express.Router();

const nutritionController = require("../controllers/nutritionController");

router.get("/", nutritionController.getMeals);

router.post("/", nutritionController.addMeal);

module.exports = router;

const express = require("express");

const router = express.Router();

const nutritionController = require("../controllers/nutritionController");

router.get("/", nutritionController.getMeals);

router.post("/", nutritionController.addMeal);

router.put("/:id", nutritionController.updateMeal);

router.delete("/:id", nutritionController.deleteMeal);

module.exports = router;