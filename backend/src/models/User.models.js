import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema({
    name:{
        type: String,
        required : true,
    },
    username:{
        type: String,
        required : true,
        unique : true,
    },
    password:{
        type: String,
        required: true,
    },
    email:{
        type : String,
        required : true,
        unique : true,
    },
    followers:{
        type : Array,
        default : [],
    },
    following:{
        type : Array,
        default : [],
    }, 
    bookmark:{
        type: Array,
        default : [],
    }
},{timestamps : true});

export const User = mongoose.model('User', UserSchema);