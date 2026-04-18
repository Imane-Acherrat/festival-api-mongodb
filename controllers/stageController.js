const mongoose = require("mongoose");
const Stage = require("../models/Stage");
const Artist = require("../models/Artist");

// GET /stages
// Return all stages
exports.getAllStages = async (req, res) => {
    try {
        // find() returns all documents from the Stage collection
        const stages = await Stage.find();

        res.status(200).json(stages);
    } catch (error) {
        // Server error
        res.status(500).json({ message: error.message });
    }
};

// GET /stages/:id
// Return one stage by id
exports.getStageById = async (req, res) => {
    try {
        // Get id from URL
        const { id } = req.params;

        // Check if id format is a valid MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid stage id" });
        }

        // Search for the stage by id
        const stage = await Stage.findById(id);

        // If no stage is found
        if (!stage) {
            return res.status(404).json({ message: "Stage not found" });
        }

        // Return the found stage
        res.status(200).json(stage);
    } catch (error) {
        // Server error
        res.status(500).json({ message: error.message });
    }
};

// POST /stages
// Create a new stage
exports.createStage = async (req, res) => {
    try {
        // Get data from request body
        const { name, city, capacity } = req.body;

        // Check required fields
        // capacity === undefined is used because capacity can be 0
        if (!name || !city || capacity === undefined) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Create a new document in MongoDB
        const newStage = await Stage.create({ name, city, capacity });
        // { name, city, capacity } <=> { name: name, city: city, capacity: capacity }

        // Return created document
        res.status(201).json(newStage);
    } catch (error) {
        // Validation error or other request error
        res.status(400).json({ message: error.message });
    }
};

// PUT /stages/:id
// Update a stage
exports.updateStage = async (req, res) => {
    try {
        // Get id from URL
        const { id } = req.params;

        // Check if id is valid
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid stage id" });
        }

        // Update stage by id
        const updatedStage = await Stage.findByIdAndUpdate(id, req.body, {
            // Return updated document instead of old one
            new: true,

            // Apply schema validations during update (ex: required and trim)
            runValidators: true,
        });

        // If stage does not exist
        if (!updatedStage) {
            return res.status(404).json({ message: "Stage not found" });
        }

        // Return updated stage
        res.status(200).json(updatedStage);
    } catch (error) {
        // Validation error or other request error
        res.status(400).json({ message: error.message });
    }
};

// DELETE /stages/:id
// Delete a stage
exports.deleteStage = async (req, res) => {
    try {
        // Get id from URL
        const { id } = req.params;

        // Check if id is valid
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid stage id" });
        }

        // Delete stage by id
        const deletedStage = await Stage.findByIdAndDelete(id);

        // If stage does not exist
        if (!deletedStage) {
            return res.status(404).json({ message: "Stage not found" });
        }

        // Return success message
        res.status(200).json({ message: "Stage deleted successfully" });
    } catch (error) {
        // Server error
        res.status(500).json({ message: error.message });
    }
};

// GET /stages/:id/artists
// Return all artists that belong to one stage
exports.getArtistsByStage = async (req, res) => {
    try {
        // Get stage id from URL
        const { id } = req.params;

        // Check if id is valid
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid stage id" });
        }

        // Check if the stage exists
        const stage = await Stage.findById(id);

        if (!stage) {
            return res.status(404).json({ message: "Stage not found" });
        }

        // Find all artists where stageId is equal to the stage id
        // sort({ name: 1 }) sorts artists by name in ascending order
        const artists = await Artist.find({ stageId: id }).sort({ name: 1 });

        // Return artists
        res.status(200).json(artists);
    } catch (error) {
        // Server error
        res.status(500).json({ message: error.message });
    }
};


// Another possible way is to create the functions first,
// then export them at the end with module.exports

// Example:
// module.exports = {
//     getAllStages,
//     getStageById,
//     createStage,
//     updateStage,
//     deleteStage,
//     getArtistsByStage,
// };