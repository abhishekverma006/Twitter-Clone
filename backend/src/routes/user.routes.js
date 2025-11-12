import express from 'express';
import { bookmark, Login, Logout, Register, getMyProfile , getOtherUsers , follow, unfollow } from '../controllers/User.controllers.js';
import { isAuthenticated } from '../utils/auth.js';

const router = express.Router();

router.route("/register").post(Register);
router.route("/login").post(Login);
router.route("/logout").get(Logout);
router.route("/bookmark/:id").put(isAuthenticated , bookmark);
router.route("/profile/:id").get(isAuthenticated, getMyProfile);
router.route("/otheruser/:id").get(isAuthenticated, getOtherUsers);
router.route("/follow/:id").post(isAuthenticated, follow);
router.route("/unfollow/:id").post(isAuthenticated, unfollow);

export default router;