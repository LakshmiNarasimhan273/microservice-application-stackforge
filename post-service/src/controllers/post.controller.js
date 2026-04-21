const postService = require("../services/post.service");
const apiResponse = require("../../../shared/utils/apiResponse");
const statusCodes = require("../../../shared/constants/statusCodes");

const create = async (req, res, next) => {
    try{
        const post = await postService.createPost(req.body, req.user.userId);
        return apiResponse(res, statusCodes.CREATED, "Post Created", post);
    }catch(err){
        next(err);
    }
}

const myPost = async (req, res, next) => {
    try{
        const posts = await postService.getPost(req.user.userId);
        return apiResponse(res, statusCodes.OK, "", posts);
    }catch(err){
        next(err);
    }
}

const remove = async (req, res, next) => {
    try{
        await postService.deletePost(req.params.id, req.user.userId);
        return apiResponse(res, statusCodes.OK, "Post deleted");
    }catch(err){
        next(err);
    }
}

module.exports = { create, remove, myPost };