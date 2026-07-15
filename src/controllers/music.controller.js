const musicModel = require("../models/music.model")
const { uploadFile } = require("../services/storage.service")
const albumModel = require("../models/album.model")


async function createMusic(req, res) {

    const { title } = req.body
    const file = req.file

    const result = await uploadFile(file.buffer.toString("base64"))

    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: req.user.id
    })

    res.status(201).json({
        message: "Music is created",
        music: music
    })
}

async function createAlbum(req, res) {

    // const { title, musicIds } = req.body;
    const album = await albumModel.create({
        title: req.body.title,
        artist: req.user.id,
        musics: req.body.musicIds
    })
    res.status(201).json({
        message: "Ablum created successfully",
        id: album._id,
        title: album.title,
        artist: album.artist,
        musics: album.musics

    })
}

async function getAllMusics(req, res) {
    const musics = await musicModel.find().limit(10).populate("artist", "username email")
    res.status(200).json({
        message: "Music fetched successfully",
        musics: musics
    })
}

async function getAllAlbums(req, res) {
    const albums = await albumModel.find().limit(10).select("title artist").populate("artist", "username email")
    res.status(200).json({
        message: "Album fetched successfully",
        albums
    })
}

async function getAllAlbumsById(req,res){
     
    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate("artist", "username email")
    return res.status(200).json({
        message:"Album fetched successfully",
        album:album
    })
}

module.exports = { createMusic, createAlbum, getAllMusics, getAllAlbums , getAllAlbumsById }