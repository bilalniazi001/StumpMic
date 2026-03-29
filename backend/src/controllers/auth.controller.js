const jwt = require('jsonwebtoken');
const User = require('../models/User.model');
const logger = require('../utils/logger');
const { hashPassword, comparePassword } = require('../utils/encryption');
const { successResponse, errorResponse } = require('../utils/response');

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return errorResponse(res, 'Invalid credentials', 401);
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    return successResponse(res, { token, user: { id: user.id, email: user.email, role: user.role } }, 'Login successful');
  } catch (error) {
    logger.error('Login error: %O', error);
    return errorResponse(res, 'Internal server error');
  }
};

exports.register = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return errorResponse(res, 'User with this email already exists', 400);
    }

    const hashedPassword = await hashPassword(password);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role: role || 'Author'
    });

    return successResponse(res, { id: user.id, username: user.username, email: user.email }, 'User registered successfully', 201);
  } catch (error) {
    logger.error('Registration error: %O', error);
    return errorResponse(res, 'Internal server error');
  }
};
