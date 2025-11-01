const express = require('express');
const router = express.Router();
const {handleShortUrlMaker , handleOriginalUrl ,handleAllUrls , handleDeleteUrl} = require('../controllers/url')
const {handleAuthenticatedUser} = require('../middleware/auth')

router.post('/urlshortner',handleAuthenticatedUser , handleShortUrlMaker)
router.get('/allurls' ,handleAuthenticatedUser, handleAllUrls)
router.get('/:id' , handleOriginalUrl)
router.delete('/:id' ,handleAuthenticatedUser, handleDeleteUrl)


module.exports = router;