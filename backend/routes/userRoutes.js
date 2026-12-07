const express = require("express")
const router = express.Router();

const { getusers, getdonors,getusersById,getdonorsById} = require("../controller/userController")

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
    authmiddleware,getdonorsById
)
router.patch("/updateuserprofile",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
)
module.exports = router;

