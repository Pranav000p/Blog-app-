//import the models
const Post = require("../models/Post");
const Like = require("../models/likesModel");

//like a post

exports.likePost = async (req,res) => {
    try{
        const {post, user} = req.body

        const like = new Like({
            post:post,
            user:user
        });

        const savedLike = await like.save();    

        //update the post model , push the like into post's like array
        const updatedPost = await Post.findByIdAndUpdate(post,{$push:{likes:savedLike._id} }, {new:true})
                            .populate("likes") //populate the likes array with like documents
                            .exec();
        res.json({
            post:updatedPost,
        })  

    }
    catch(error){
        return res.status(400).json({
            error:"Error While liking the post",
        });
    }

}



//unlike  a post
exports.unlikePost = async (req,res) => {
    try{

        const {post , like} = req.body;
        //find and delete the like collection me se
        const deletedLike = await Like.findOneAndDelete({post:post, _id:like});

        // update the post collection 
        const updatePost =  await Post.findByIdAndDelete(post,
                                                        {$pull:{Likes:deletedLike._id}},
                                                        {new: true})
                

        res.json({
            post:updatePost,
        })  

    }
    catch(error){
        return res.status(400).json({
            error:"Error While unliking the post",
        });
    }
}
