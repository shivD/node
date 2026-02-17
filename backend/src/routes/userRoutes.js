import express from 'express';
import { createUser, getAllUsers } from '../controllers/userController.js';
const app = express();
const router = express.Router();
router.get("/users", getAllUsers);
router.get("/createuser", createUser);




export default router;