const db = require("../database/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Register
exports.register = async (req, res) => {

    const { fullname, email, password } = req.body;

    try {

        const hash = await bcrypt.hash(password, 10);

        db.run(
            "INSERT INTO users(fullname,email,password) VALUES(?,?,?)",
            [fullname, email, hash],
            function(err){

                if(err){
                    return res.status(500).json({
                        success:false,
                        message:err.message
                    });
                }

                res.json({
                    success:true,
                    message:"Registration Successful"
                });

            }
        );

    } catch(error){

        res.status(500).json(error);

    }

};

// Login
exports.login = (req,res)=>{

    const {email,password}=req.body;

    db.get(

        "SELECT * FROM users WHERE email=?",

        [email],

        async(err,user)=>{

            if(err)
                return res.status(500).json(err);

            if(!user)
                return res.status(404).json({
                    message:"User not found"
                });

            const match = await bcrypt.compare(password,user.password);

            if(!match){

                return res.status(401).json({
                    message:"Incorrect password"
                });

            }

            const token = jwt.sign(

                {
                    id:user.id,
                    email:user.email
                },

                "fitness_secret",

                {
                    expiresIn:"1d"
                }

            );

            res.json({

                success:true,

                token,

                fullname:user.fullname

            });

        }

    );

};