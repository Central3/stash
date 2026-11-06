import express from "express";
import passport from "passport";

import {
  renderSignup,
  renderLogin,
  signUp,
  login,
} from "../controllers/authController.js";
import {
  validateSignup,
  validateLogin,
} from "../validations/userValidation.js";
import { checkLoggedIn } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use((req, res, next) => {
  res.set(
    "Cache-Control",
    "no-cache, private, no-store, must-revalidate, max-stale=0, post-check=0, pre-check=0"
  );
  next();
});

router.get("/log-in", checkLoggedIn, renderLogin);
router.post("/log-in", validateLogin, login, (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      const { password, ...formData } = req.body;

      return res.status(401).render("login", {
        prevData: formData,
        sessionMessages: [info?.message || "Invalid credentials"],
      });
    }

    req.login(user, (loginErr) => {
      if (loginErr) return next(loginErr);

      return res.redirect("/");
    });
  })(req, res, next);
});

router.get("/sign-up", checkLoggedIn, renderSignup);
router.post("/sign-up", validateSignup, signUp);

router.get("/log-out", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect("/log-in");
  });
});

export default router;
