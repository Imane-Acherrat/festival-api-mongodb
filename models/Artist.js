const mongoose = require("mongoose");

const artistSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            // required: [true, "Artist name is required"]
            // true  -> le champ est obligatoire
            // le deuxième élément -> message d’erreur personnalisé
            //         affiché si le champ est absent
            required: [true, "Artist name is required"],
            // trim: true
            // supprime automatiquement les espaces au début
            // et à la fin de la chaîne
            // exemple : "  CMC  " devient "CMC"
            trim: true,
        },
        genre: {
            type: String,
            required: [true, "Genre is required"],
            trim: true,
        },
        country: {
            type: String,
            required: [true, "Country is required"],
            trim: true,
        },
        stageId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Stage",
            required: [true, "stageId is required"],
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

module.exports = mongoose.model("Artist", artistSchema);