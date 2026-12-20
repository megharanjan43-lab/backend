const songModel = require("../models/song.model")
const storageService = require("../services/storage.service")
const id3 = require("node-id3")


async function uploadSong(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "A song file is required" })
        }

        const songBuffer = req.file.buffer
        const { mood } = req.body
        const tags = id3.read(songBuffer) || {}

        const [songFile, posterFile] = await Promise.all([
            storageService.uploadFile({
                buffer: songBuffer,
                filename: req.file.originalname,
                folder: "songs",
            }),
            tags.image?.imageBuffer
                ? storageService.uploadFile({
                    buffer: tags.image.imageBuffer,
                    filename: tags.image.fileName || "poster.jpg",
                    folder: "posters",
                })
                : Promise.resolve(null),
        ])

        const posterUrl = posterFile?.url || songFile.url

        const song = await songModel.create({
            title: tags.title || req.file.originalname,
            url: songFile.url,
            posterUrl,
            mood,
        })

        return res.status(201).json({
            message: "Song uploaded successfully",
            song,
        })
    } catch (error) {
        console.error("Song upload failed:", error)
        return res.status(500).json({
            message: "Song upload failed",
            error: error.message,
        })
    }
}   

async function getSong(req, res) {
    try {
        const { mood } = req.query
        const filter = mood ? { mood } : {}
        const songs = await songModel.find(filter)

        if (songs.length === 0) {
            return res.status(404).json({
                message: "No songs found",
            })
        }

        const song = songs[Math.floor(Math.random() * songs.length)]

        return res.status(200).json({
            message: "Song fetched successfully",
            song,
        })
    } catch (error) {
        console.error("Song fetch failed:", error)
        return res.status(500).json({
            message: "Song fetch failed",
            error: error.message,
        })
    }
}

 module.exports = {uploadSong,getSong}