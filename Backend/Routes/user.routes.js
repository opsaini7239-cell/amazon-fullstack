const express = require('express');
const {create,login } = require('../Controller/user.controller')
const verify = require('../Middleware/authmiddleware')

const router = express.Router()

router.post('/resister',create)
router.post('/login',login)

module.exports= router;