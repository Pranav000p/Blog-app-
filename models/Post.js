const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:true,
        
        }, 
        
        body:{
            type:String,
            required:true,
        },
        likes:[
            {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Like",
            }
    ],

        Comments:[{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Comment",
            }
        ]
    })


    //export
module.exports= mongoose.model("Post", PostSchema);



