const mongoose = require("mongoose");

const stageSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Stage name is required"],
            trim: true,
        },
        city: {
            type: String,
            required: [true, "City is required"],
            trim: true,
        },
        capacity: {
            type: Number,
            required: [true, "Capacity is required"],
            min: [1, "Capacity must be greater than 0"],
        },
    },
    {
        // timestamps: true
        // demande à Mongoose d’ajouter automatiquement
        // deux champs dans chaque document :
        // createdAt -> date de création
        // updatedAt -> date de dernière modification
        timestamps: true,
    }
);

module.exports = mongoose.model("Stage", stageSchema);