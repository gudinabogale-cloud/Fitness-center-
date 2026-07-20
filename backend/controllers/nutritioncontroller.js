const db = require("../database/database");

exports.getMeals = (req, res) => {

    db.all(

        "SELECT * FROM nutrition",

        [],

        (err, rows) => {

            if (err)

                return res.status(500).json(err);

            res.json(rows);

        }

    );

};

exports.addMeal = (req, res) => {

    const {

        mealType,
        foodName,
        calories,
        protein

    } = req.body;

    db.run(

        `INSERT INTO nutrition
        (mealType,foodName,calories,protein)
        VALUES(?,?,?,?)`,

        [

            mealType,
            foodName,
            calories,
            protein

        ],

        function(err) {

            if (err)

                return res.status(500).json(err);

            res.json({

                message: "Meal Added",

                id: this.lastID

            });

        }

    );

};


exports.updateMeal = (req, res) => {

    const { id } = req.params;

    const {
        mealType,
        foodName,
        calories,
        protein
    } = req.body;

    db.run(
        `UPDATE nutrition
         SET mealType=?,
             foodName=?,
             calories=?,
             protein=?
         WHERE id=?`,
        [
            mealType,
            foodName,
            calories,
            protein,
            id
        ],
        function(err) {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: "Meal Updated"
            });

        }
    );

};

exports.deleteMeal = (req, res) => {

    const { id } = req.params;

    db.run(
        "DELETE FROM nutrition WHERE id=?",
        [id],
        function(err) {

            if (err)
                return res.status(500).json(err);

            res.json({
                message: "Meal Deleted"
            });

        }
    );

};