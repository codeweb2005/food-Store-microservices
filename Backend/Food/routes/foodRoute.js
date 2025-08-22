import express from 'express';
import { addFood, listFood, removeFood, getFoodImage } from '../controllers/foodController.js';
import multer from 'multer';
const foodRouter = express.Router();

//Image Storage Engine (Saving Image as Base64 in MongoDB)

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 1 * 1024 * 1024 // 1MB limit
    }
})

foodRouter.get("/list",listFood);
foodRouter.get("/image/:id",getFoodImage);
foodRouter.post("/add",upload.single('image'),addFood);
foodRouter.post("/remove",removeFood);

export default foodRouter;