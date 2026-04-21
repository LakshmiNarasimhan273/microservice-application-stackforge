const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const postController = require("../controllers/post.controller");

router.post("/", authMiddleware, postController.create);
router.get("/", authMiddleware, postController.myPost);
router.delete("/:id", authMiddleware, postController.remove);

module.exports = router;