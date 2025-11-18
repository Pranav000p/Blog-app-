//import model
const Post = require("../models/Post")
const Comment = require("../models/commentModel")

//business logic

exports.createComment =async (req,res)=>{
    try{
    //fetch data from req body
    const {post, user, body} = req.body;
    //create a comment object 
    const comment = new Comment({
        post,
        user,
        body
    })

    //save the new comment into the database
    // we use save method
    const savedComment = await comment.save();
    
    //find the post by ID , addd the new comment to it's comment array
    const updatedPost = await Post.findByIdAndUpdate(post,{$push:{comments:savedComment._id} }, {new:true})
                        .populate("comments") //populate the comments array with commment documents
                        .exec();

    res.json({
        post:updatedPost,
    })
    
    }
    catch(error){
        return res.status(500).json({
            error:"Error While creating comment",
        });
        
    }
}

