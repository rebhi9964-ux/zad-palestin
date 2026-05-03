const mongoose = require('mongoose');

const weightSchema = new mongoose.Schema({
    label: { type: String, required: true },
    price: { type: Number, required: true }
});

const mealSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['heritage', 'rice', 'grill', 'stuffed', 'pizza', 'salads', 'falafel', 'sandwich']
    },
    tags: [{
        type: String,
        enum: ['chicken', 'meat', 'vegetarian', 'popular']
    }],
    image: {
        type: String,
        required: true,
        default: ''
    },
    badge: {
        type: String,
        default: null
    },
    weights: [weightSchema],
    originalId: {
        type: Number,
        default: null
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Meal', mealSchema);