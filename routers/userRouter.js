const express=require("express")
const router=express.Router();
const {register, login,editProfile,getUserProfile,deleteUser }=require("../controllers/authController");
router.post("/register",register)
router.post("/login",login)
router.patch("/edit/:id",editProfile)
router.get("/getme/:id",getUserProfile)
router.delete("/delete",deleteUser)
module.exports=router;