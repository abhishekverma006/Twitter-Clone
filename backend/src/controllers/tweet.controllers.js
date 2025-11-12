import { Tweet } from "../models/Tweet.models.js";
import { User } from "../models/User.models.js";


export const createTweet = async(req,res)=>{
    try {
        const {description , id} = req.body;

        console.log(req.body)

        if(!description || !id){
            return res.status(401).json({
                message : "fileds are required",
                success : false
            })
        };
        await Tweet.create({
            description,
            userId : id,
        })

        return res.status(201).json({
            message : "Tweet created successfully",
            success : true,
        })
        
    } catch (error) {
        console.log(error);
    }
}

export const deleteTweet = async (req,res) =>{
    try {

        const {id} = req.params;
        const tweetId = await Tweet.findByIdAndDelete(id);

        console.log(tweetId);

        return res.status(200).json({
            message : "Tweet deleted succesfully",
            success : true
        })

        
    } catch (error) {
        console.log(error);
    }
}

export const likeOrDislike = async (req,res) =>{
    try {
        const loggedInUserId = req.body.id;
        const tweetId = req.params.id ;

        const tweet = await Tweet.findById(tweetId);

        if(tweet.like.includes(loggedInUserId)){
            // dislike
            await Tweet.findByIdAndUpdate(tweetId, {$pull:{like:loggedInUserId}});
            return res.status(200).json({
                message : "User dislike your tweet"
            })
        }
        else{
            // like
            await Tweet.findByIdAndUpdate(tweetId, {$push:{like:loggedInUserId}});
            return res.status(200).json({
                message : "User like your tweet"
            })
        }

    } catch (error) {
        console.log(error)
    }
}

export const getAllTweets = async (req,res) => {
    // loggedInUser ka tweet + following user tweet
    try {
        const id = req.params.id;
        const loggedInUser = await User.findById(id);
        const loggedInUserTweets = await Tweet.find({userId:id});
        const followingUserTweet = await Promise.all(loggedInUser.following.map((otherUsersId)=>{
            return Tweet.find({userId:otherUsersId});
        }));
        return res.status(200).json({
            tweets:loggedInUserTweets.concat(...followingUserTweet),
        })
    } catch (error) {
        console.log(error);
    }
}
export const getFollowingTweets = async (req,res) =>{
    try {
        const id = req.params.id;
        const loggedInUser = await User.findById(id); 
        const followingUserTweet = await Promise.all(loggedInUser.following.map((otherUsersId)=>{
            return Tweet.find({userId:otherUsersId});
        }));
        return res.status(200).json({
            tweets:[].concat(...followingUserTweet)
        });
    } catch (error) {
        console.log(error);
    }
}