const express = require('express')
const router = express.Router()
const trackController = require('../controllers/tracks')

router.post('/tracks', trackController.createTrack)
router.get('/tracks', trackController.trackIndex)
router.get('/tracks/:id', trackController.showTrack)
router.put('/tracks/:id', trackController.updateTrack)
router.delete('/tracks/:id', trackController.deleteTrack)
module.exports = router