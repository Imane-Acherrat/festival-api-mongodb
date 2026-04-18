const mongoose = require("mongoose");
const Artist = require("../models/Artist");
const Stage = require("../models/Stage");
const Concert = require("../models/Concert");

// GET /artists
// Return all artists
exports.getAllArtists = async (req, res) => {
    try {
        // Get query parameters from URL
        const { genre, stageId, name } = req.query;

        // Object that will contain filter conditions
        const filter = {};

        // Filter by genre
        if (genre) {
            filter.genre = genre;
        }

        // Filter by stage id
        if (stageId) {
            // Check if stageId format is valid
            if (!mongoose.Types.ObjectId.isValid(stageId)) {
                return res.status(400).json({ message: "Invalid stageId" });
            }

            filter.stageId = stageId;
        }

        // Search artist by name
        if (name) {
            // $regex allows partial search
            // $options: "i" means case insensitive
            // Example: "ma" can match "Maalem", "samira", etc.
            filter.name = { $regex: name, $options: "i" };
        }

        const artists = await Artist.find(filter)
            // Replace stageId with the full stage document
            .populate("stageId")

        res.status(200).json(artists);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /artists/:id
// Return one artist by id
exports.getArtistById = async (req, res) => {
    try {
        // Get id from URL
        const { id } = req.params;

        // Check if id is a valid MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid artist id" });
        }

        const artist = await Artist.findById(id)

            // Replace stageId with stage data
            .populate("stageId");

        // If artist does not exist
        if (!artist) {
            return res.status(404).json({ message: "Artist not found" });
        }

        res.status(200).json(artist);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST /artists
// Create a new artist
exports.createArtist = async (req, res) => {
    try {
        // Get data from request body
        const { name, genre, country, stageId } = req.body;

        // Check required fields
        if (!name || !genre || !country || !stageId) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Check if stageId format is valid
        if (!mongoose.Types.ObjectId.isValid(stageId)) {
            return res.status(400).json({ message: "Invalid stageId" });
        }

        // Check if stage exists before creating artist
        const stageExists = await Stage.findById(stageId);

        if (!stageExists) {
            return res.status(404).json({ message: "Stage not found" });
        }

        // Create artist document
        const newArtist = await Artist.create({
            name,
            genre,
            country,
            stageId,
        });

        res.status(201).json(newArtist);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// PUT /artists/:id
// Update an artist
exports.updateArtist = async (req, res) => {
    try {
        // Get artist id from URL
        const { id } = req.params;

        // Get stageId from request body if provided
        const { stageId } = req.body;

        // Check if artist id is valid
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid artist id" });
        }

        // If stageId is included in update
        if (stageId) {
            // Check if stageId is valid
            if (!mongoose.Types.ObjectId.isValid(stageId)) {
                return res.status(400).json({ message: "Invalid stageId" });
            }

            // Check if stage exists
            const stageExists = await Stage.findById(stageId);

            if (!stageExists) {
                return res.status(404).json({ message: "Stage not found" });
            }
        }

        const updatedArtist = await Artist.findByIdAndUpdate(id, req.body, {
            // Return updated document
            new: true,

            // Apply schema validations
            runValidators: true,
        });

        // If artist does not exist
        if (!updatedArtist) {
            return res.status(404).json({ message: "Artist not found" });
        }

        res.status(200).json(updatedArtist);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE /artists/:id
// Delete an artist
exports.deleteArtist = async (req, res) => {
    try {
        // Get artist id from URL
        const { id } = req.params;

        // Check if id is valid
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid artist id" });
        }

        // Delete artist by id
        const deletedArtist = await Artist.findByIdAndDelete(id);

        // If artist does not exist
        if (!deletedArtist) {
            return res.status(404).json({ message: "Artist not found" });
        }

        res.status(200).json({ message: "Artist deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /artists/:id/concerts
// Return all concerts of one artist
exports.getConcertsByArtist = async (req, res) => {
    try {
        // Get artist id from URL
        const { id } = req.params;

        // Check if id is valid
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid artist id" });
        }

        // Check if artist exists
        const artist = await Artist.findById(id);

        if (!artist) {
            return res.status(404).json({ message: "Artist not found" });
        }

        const concerts = await Concert.find({ artistId: id })

            // Sort by date ascending then by time ascending
            .sort({ date: 1, time: 1 });

        res.status(200).json(concerts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Another possible way is to create the functions first,
// then export them at the end with module.exports

// Example:
// module.exports = {
//   getAllArtists,
//   getArtistById,
//   createArtist,
//   updateArtist,
//   deleteArtist,
//   getConcertsByArtist,
// };