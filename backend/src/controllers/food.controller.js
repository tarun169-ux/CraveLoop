const path = require("path");
const { v4: uuid } = require("uuid");
const { uploadFile } = require("../services/storage.services");
const foodItemModel = require("../models/fooditem.model");

async function createfood(req, res) {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    try {
        const filename = uuid() + path.extname(req.file.originalname);
        const fileuploadresult = await uploadFile(req.file.buffer, filename);
        const newFoodItem = new foodItemModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            video: fileuploadresult.url,
            foodPartner: req.foodPartner._id
        });

        await newFoodItem.save();        
        return res.status(201).json({
            message: "Food item created successfully",
            url: fileuploadresult.url,
            
            foodItem: newFoodItem
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Error creating food item", error: error.message });
    }
}
async function getAllFoodItems(req, res) {
    try {
        const foodItems = await foodItemModel.find();
        return res.status(200).json({ foodItems });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Error fetching food items", error: error.message });
    }
}

module.exports = {
    createfood,
    getAllFoodItems
};
