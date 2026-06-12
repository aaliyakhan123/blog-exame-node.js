const express = require('express');
const router = express.Router();

const commentController =
require('../controllers/comment');

const auth =
require('../middleware/auth');


router.post(
    '/comment/:id',
    auth,
    commentController.addComment
);


router.get(
    '/comments',
    auth,
    commentController.getComments
);

module.exports = router;