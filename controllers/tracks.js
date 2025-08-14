const Track = require('../models/track')

async function createTrack(req, res){
    console.log('You are in the create track controller')
    try {
        console.log('Req.body is: ', req.body)
        const createdTrack = await Track.create(req.body)
        res.status(201).json(createdTrack)
    } catch (err) {
        console.log(err)
        res.status(500).json({error: err.message})
    }
}

async function trackIndex(req, res){
    try {
        const allTracks = await Track.find()
        if (allTracks.length){
            res.status(200).json(allTracks)
        } else {
            res.sendStatus(204)
        }
        
    } catch (err){
        console.log(err)
    }
}

async function showTrack(req, res){
    try {
        const track = await Track.findById(req.params.id)
        if (track){
            res.status(200).json(track)
        } else {
            res.sendStatus(404)
        }
        
    } catch (err) {
        res.status(500).json({error: err.message})
    }
}

async function deleteTrack(req, res){
    try {
        const track = await Track.findByIdAndDelete(req.params.id)
        if (track){
            res.status(200).json(track)
        } else {
            res.sendStatus(404)
        }
        

    } catch (err){
        res.status(500).json({error: err.message})
    }
}

async function updateTrack(req, res){
    try {
        const track = await Track.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        )
        res.status(200).json(track)
    } catch (err){
        res.status(500).json({error: err.message})
    }
}

module.exports = {
    createTrack,
    trackIndex,
    showTrack,
    deleteTrack,
    updateTrack
}