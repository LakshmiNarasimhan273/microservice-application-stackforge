const postModel = require("../models/post.model");
const statusCodes = require("../../../shared/constants/statusCodes");

const createPost = async (data, userId) => {
    const post = await postModel.create({
        ...data, userId
    });
    return post;
}

const getPost = async (userId) => {
    const post = await postModel.find({userId}).sort({createdAt: -1});
    return post;
}

const deletePost = async (postId, userId) => {
    const post = await postModel.findById(postId);

    if(!post){
        const err = new Error ("Post not found");
        err.status = statusCodes.NOT_FOUND;
        throw err;
    }

    if(post.userId.toString() !== userId){
        const err = new Error("Access denied to delete this post");
        err.status = statusCodes.FORBIDDEN;
        throw err;
    }

    await postModel.deleteOne();

    return true;
}

module.exports = { createPost, deletePost, getPost };