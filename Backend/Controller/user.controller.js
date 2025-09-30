const user = require('../Models/user.models');
const jwt = require('jsonwebtoken');
require('dotenv').config();
// Token generate function
const generateToken = (userData) => {
    return jwt.sign(
        { id: userData.id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );
};
const create = async (req, res) => {
    try {
        const email = req.body.email;
        const check = await user.findOne({ where: { email } });
        if (check)
            return res.status(400).json({
                message: "Email already registered, please login"
            });
        const response = await user.create(req.body);
        const token = generateToken(response);
        res.status(200).json({ success: "successful", data: response, token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
 const login = async (req, res) => {
    try {
        const email = req.body.email;
        const password = req.body.password;
        const check = await user.findOne({ where: { email } });
        if (!check) {
            return res.status(400).json({
                message: "Email not found, please register now"
            });
        }
        if (check.password !== password) {
            return res.status(400).json({
                message: 'Invalid password'
            });
        }
      const token = generateToken(check);
        res.status(200).json({ message: "successful", data: check, token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
module.exports = { create, login };