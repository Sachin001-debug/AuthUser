import express from "express";
import authMiddleware from "../middleware/updateMiddleware.js";
import {
  updateEmail,
  updatePassword,
  updateName,
} from "../controller/userUpdateController.js";

const updateRouter = express.Router();

updateRouter.put("/email", authMiddleware, updateEmail);
updateRouter.put("/password", authMiddleware, updatePassword);
updateRouter.put("/name", authMiddleware, updateName);

export default updateRouter;
