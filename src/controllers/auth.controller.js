const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")



async function registerUser(req, res) {
    const { username, email, password, role = "user" } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        $or: [
            { email },
            { username }
        ]
    });

    if (isUserAlreadyExists) {
        return res.status(409).json({
            message: "User already exists"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        username, email, password: hash, role
    })

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, (process.env.JWT_PVT_KEY))


    res.cookie("token", token)

    res.status(201).json({
        message: "User successfully registered",
        user: user
    })
}


async function loginUser(req, res) {

    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if (!user) {
        return res.status(410).json({
            message: "Such user doesn't exists"
        })
    }


    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid Credential"
        })
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, (process.env.JWT_PVT_KEY))

    res.cookie("token", token)

    res.status(201).json({
        message: "User successfully Logged in",
    })
}

async function logoutUser(req,res){
    res.clearCookie("token")
    res.status(200).json({
        message:"User loggoed out succcessfully"
    })
}



module.exports = { registerUser, loginUser , logoutUser }