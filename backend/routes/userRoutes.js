const express = require("express")
const router = express.Router();

const { getusers, getdonors,getusersById,getdonorsById,updateuserprofile,updatedonorprofile,getdonorProfilePhoto,getuserProfilePhoto,uploaddonorprofilephoto,uploaduserprofilephoto} = require("../controller/userController")

router.get("/getusers",getusers);
router.get("/getdonors",getdonors);
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

const upload=require("../middleware/uploadimagemiddleware")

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
router.patch("/updatedonorprofile",
    authmiddleware,
    authorizedrole("admin"),
    updatedonorprofile
)

router.post("/uploaduserprofilephoto",
    authmiddleware,
    authorizedroles("admin","user"),
    upload.single("profilePhotoKey"),
    uploaduserprofilephoto
    
)

router.post("/uploaddonorprofilephoto",
    authmiddleware,
    authorizedroles("admin"),
    upload.single("profilePhotoKey"),
   uploaddonorprofilephoto
)

router.get("/getuserprofilephoto",
    authmiddleware,
    getuserProfilePhoto
)

router.get("/getdonorprofilephoto",
    authmiddleware,
  getdonorProfilePhoto
)



module.exports = router;

