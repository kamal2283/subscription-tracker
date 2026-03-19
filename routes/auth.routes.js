import { Router } from "express";
import { signIn, signOut, signUp } from "../controllers/auth.controller.js";

const authRouter = Router();

// path: /api/v1/auth/sign-up
// POST sign up
authRouter.post("/signup", signUp);

// POST sign in
authRouter.post("/signin", signIn);

// POST sign out
authRouter.post("/signout", (req, res) => res.send("signout"));

export default authRouter;
