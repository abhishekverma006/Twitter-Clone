import mongoose, { Schema } from 'mongoose';

const TweetSchema = new Schema({
    description:{
        type:String,
        required: true,
    },
    like : {
        type : Array,
        default : [],
    },
    userId:{
        type : mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }

},{timestamps:true});

export const Tweet = mongoose.model('Tweet', TweetSchema);