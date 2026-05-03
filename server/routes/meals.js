const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Meal = require('../models/Meal');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = path.join(__dirname, '..', 'uploads');
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, 'meal-' + uniqueSuffix + ext);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: function (req, file, cb) {
        const allowedTypes = /jpeg|jpg|png|gif|webp/;
        const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mime = allowedTypes.test(file.mimetype.split('/')[1]) || file.mimetype.startsWith('image/');

        if (ext && mime) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed (jpeg, jpg, png, gif, webp)'));
        }
    }
});

router.get('/', async (req, res) => {
    try {
        const meals = await Meal.find().sort({ createdAt: 1 });
        res.json({ success: true, data: meals });
    } catch (error) {
        console.error('Error fetching meals:', error);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const meal = await Meal.findById(req.params.id);
        if (!meal) {
            return res.status(404).json({ success: false, message: 'Meal not found.' });
        }
        res.json({ success: true, data: meal });
    } catch (error) {
        console.error('Error fetching meal:', error);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
});

router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        const { name, description, price, category, tags, badge } = req.body;

        if (!name || !price || !category) {
            return res.status(400).json({
                success: false,
                message: 'Name, price, and category are required.'
            });
        }

        let weights = [];
        if (req.body.weights) {
            try {
                weights = JSON.parse(req.body.weights);
                if (!Array.isArray(weights)) weights = [];
            } catch (e) {
                weights = [];
            }
        }

        let tagsArray = [];
        if (tags) {
            try {
                tagsArray = JSON.parse(tags);
                if (!Array.isArray(tagsArray)) tagsArray = [];
            } catch (e) {
                tagsArray = typeof tags === 'string' ? [tags] : [];
            }
        }

        const mealData = {
            name,
            description: description || '',
            price: Number(price),
            category,
            tags: tagsArray,
            badge: badge || null,
            weights
        };

        if (req.file) {
            mealData.image = '/uploads/' + req.file.filename;
        } else {
            return res.status(400).json({
                success: false,
                message: 'Meal image is required.'
            });
        }

        const meal = new Meal(mealData);
        await meal.save();

        res.status(201).json({ success: true, data: meal });
    } catch (error) {
        console.error('Error creating meal:', error);
        if (req.file) {
            const filePath = path.join(__dirname, '..', 'uploads', req.file.filename);
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        }
        res.status(500).json({ success: false, message: 'Server error.' });
    }
});

router.put('/:id', authMiddleware, upload.single('image'), async (req, res) => {
    try {
        const { name, description, price, category, tags, badge } = req.body;

        const meal = await Meal.findById(req.params.id);
        if (!meal) {
            return res.status(404).json({ success: false, message: 'Meal not found.' });
        }

        if (name) meal.name = name;
        if (description !== undefined) meal.description = description;
        if (price) meal.price = Number(price);
        if (category) meal.category = category;
        if (badge !== undefined) meal.badge = badge || null;

        if (tags) {
            try {
                meal.tags = JSON.parse(tags);
            } catch (e) {
                meal.tags = typeof tags === 'string' ? [tags] : [];
            }
        }

        if (req.body.weights) {
            try {
                meal.weights = JSON.parse(req.body.weights);
            } catch (e) {
                meal.weights = [];
            }
        }

        if (req.file) {
            if (meal.image && meal.image.startsWith('/uploads/')) {
                const oldImagePath = path.join(__dirname, '..', meal.image);
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                }
            }
            meal.image = '/uploads/' + req.file.filename;
        }

        await meal.save();
        res.json({ success: true, data: meal });
    } catch (error) {
        console.error('Error updating meal:', error);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
});

router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const meal = await Meal.findById(req.params.id);
        if (!meal) {
            return res.status(404).json({ success: false, message: 'Meal not found.' });
        }

        if (meal.image && meal.image.startsWith('/uploads/')) {
            const imagePath = path.join(__dirname, '..', meal.image);
            if (fs.existsSync(imagePath)) {
                fs.unlinkSync(imagePath);
            }
        }

        await Meal.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Meal deleted successfully.' });
    } catch (error) {
        console.error('Error deleting meal:', error);
        res.status(500).json({ success: false, message: 'Server error.' });
    }
});

module.exports = router;