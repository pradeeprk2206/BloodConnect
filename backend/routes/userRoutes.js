const express = require("express")
const router = express.Router();

const {registerUser, loginUser, loginDonor, registerDonor, getusers, getdonors} = require("../controller/userController")
router.post("/registeruser",registerUser);
router.post("/loginuser",loginUser);
router.post("/registerdonor",registerDonor);
router.post("/logindonor",loginDonor);
router.get("/getusers",getusers);
router.get("/getdonors",getdonors);
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
router.get("/getUsers",
    authmiddleware,
    authorizedrole("admin"),
    getusers
)
router.get("/getuserbyid",
    authmiddleware,getusersById
)
router.get("/getdonorbyid",
    authmiddleware,getdonorById
)
module.exports = router;

