const express = require('express');
const router = express.Router();

const articleController =
require('../controllers/article');

const auth =
require('../middleware/auth');


router.get('/articles',
auth,
articleController.getArticles);


router.get('/myarticles',
auth,
articleController.myArticles);


router.post('/addArticle',
auth,
articleController.createArticle);

router.get('/articleForm', auth, (req,res)=>{
    res.render('articleForm');
});

module.exports = router;