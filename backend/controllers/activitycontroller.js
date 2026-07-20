const db = require("../database/database");

exports.getActivities = (req,res)=>{

db.all(

"SELECT * FROM activities",

[],

(err,rows)=>{

if(err)

return res.status(500).json(err);

res.json(rows);

}

);

};

exports.addActivity=(req,res)=>{

const{

date,

activity,

duration,

calories

}=req.body;

db.run(

`INSERT INTO activities

(date,activity,duration,calories)

VALUES(?,?,?,?)`,

[

date,

activity,

duration,

calories

],

function(err){

if(err)

return res.status(500).json(err);

res.json({

message:"Activity Added",

id:this.lastID

});

}

);

};


exports.updateActivity = (req, res) => {

    const { id } = req.params;

    const {

        date,
        activity,
        duration,
        calories

    } = req.body;

    db.run(

        `UPDATE activities
         SET date=?,
             activity=?,
             duration=?,
             calories=?
         WHERE id=?`,

        [

            date,
            activity,
            duration,
            calories,
            id

        ],

        function(err){

            if(err){

                return res.status(500).json(err);

            }

            res.json({

                message:"Activity Updated"

            });

        }

    );

};

exports.deleteActivity=(req,res)=>{

const {id}=req.params;

db.run(

"DELETE FROM activities WHERE id=?",

[id],

function(err){

if(err)

return res.status(500).json(err);

res.json({

message:"Activity Deleted"

});

}

);

};