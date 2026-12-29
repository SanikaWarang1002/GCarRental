import express from "express";
import { registerUser, loginUser, getUserProfile, updateUser, getAllUsers, toggleUserStatus, deleteUser, forgotPassword, resetPassword} from "../controllers/user.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.get("/profile", authMiddleware, getUserProfile);
userRouter.put("/update", authMiddleware, updateUser);
userRouter.get("/", authMiddleware, adminMiddleware, getAllUsers);
userRouter.put("/block/:id", authMiddleware, adminMiddleware, toggleUserStatus);
userRouter.delete("/:id", authMiddleware, adminMiddleware, deleteUser)
userRouter.post("/forgot-password", forgotPassword)
userRouter.put("/reset-password/:id", resetPassword);

export default userRouter;