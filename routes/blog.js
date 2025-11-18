const express= require("express");
const router =express.Router();

//import controllers
const {likePost,unlikePost}= require("../controllers/likeController");
const {createPost,getAllPosts} = require("../controllers/createPost");
const {createComment} = require("../controllers/commentController");




//define API routes
router.post("/comments/create",createComment);
router.post("/post/create",createPost); //map the controller with routes
router.get("/posts",getAllPosts);
router.post("/likes/like",likePost); 
router.post("/likes/unlike",unlikePost);

//export
module.exports=router; 






