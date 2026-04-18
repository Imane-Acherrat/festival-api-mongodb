const mongoose = require("mongoose");

const concertSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Concert title is required"],
            trim: true,
        },
        date: {
            type: String,
            required: [true, "Date is required"],
        },
        time: {
            type: String,
            required: [true, "Time is required"],
        },
        duration: {
            type: Number,
            required: [true, "Duration is required"],
            min: [1, "Duration must be greater than 0"],
        },
        artistId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Artist",
            required: [true, "artistId is required"],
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

module.exports = mongoose.model("Concert", concertSchema);