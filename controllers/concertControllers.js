const mongoose = require("mongoose");
const Concert = require("../models/Concert");
const Artist = require("../models/Artist");

exports.getAllConcerts = async (req, res) => {
    try {
        const concerts = await Concert.find()
            .populate("artistId")
            .sort({ date: 1, time: 1 });

        res.status(200).json(concerts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getConcertById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid concert id" });
        }

        const concert = await Concert.findById(id).populate("artistId");

        if (!concert) {
            return res.status(404).json({ message: "Concert not found" });
        }

        res.status(200).json(concert);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createConcert = async (req, res) => {
    try {
        const { title, date, time, duration, artistId } = req.body;

        if (!title || !date || !time || duration === undefined || !artistId) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        if (!mongoose.Types.ObjectId.isValid(artistId)) {
            return res.status(400).json({ message: "Invalid artistId" });
        }

        const artistExists = await Artist.findById(artistId);
        if (!artistExists) {
            return res.status(404).json({ message: "Artist not found" });
        }

        const newConcert = await Concert.create({
            title,
            date,
            time,
            duration,
            artistId,
        });

        res.status(201).json(newConcert);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateConcert = async (req, res) => {
    try {
        const { id } = req.params;
        const { artistId } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid concert id" });
        }

        if (artistId) {
            if (!mongoose.Types.ObjectId.isValid(artistId)) {
                return res.status(400).json({ message: "Invalid artistId" });
            }

            const artistExists = await Artist.findById(artistId);
            if (!artistExists) {
                return res.status(404).json({ message: "Artist not found" });
            }
        }

        const updatedConcert = await Concert.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!updatedConcert) {
            return res.status(404).json({ message: "Concert not found" });
        }

        res.status(200).json(updatedConcert);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteConcert = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid concert id" });
        }

        const deletedConcert = await Concert.findByIdAndDelete(id);

        if (!deletedConcert) {
            return res.status(404).json({ message: "Concert not found" });
        }

        res.status(200).json({ message: "Concert deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};