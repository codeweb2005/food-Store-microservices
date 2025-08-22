import foodModel from "../models/foodModel.js";

// all food list
const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({}).select('-image')
        res.json({ success: true, data: foods })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

// get food image
const getFoodImage = async (req, res) => {
    try {
        const food = await foodModel.findById(req.params.id).select('image')
        if (!food || !food.image) {
            return res.status(404).json({ success: false, message: "Image not found" })
        }
        res.json({ success: true, image: food.image })
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error" })
    }
}

// add food
const addFood = async (req, res) => {
    try {
        // Convert image to Base64
        const imageBase64 = req.file.buffer.toString('base64');
        const imageData = `data:${req.file.mimetype};base64,${imageBase64}`;

        const food = new foodModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            image: imageData,
        })

        await food.save();
        res.json({ success: true, message: "Food Added" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

// delete food
const removeFood = async (req, res) => {
    try {
        await foodModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Food Removed" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

export { listFood, addFood, removeFood, getFoodImage }