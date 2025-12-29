// controllers/tracks.js
// require the model
const Track = require('../models/track.js');

// require express
const express = require('express');

// initialize the router
const router = express.Router();

// Routes/Controllers Functions HERE

// POST + /tracks/
router.post('/', async (req, res) => {
    try {
        // use the model to insert data into DB
        const track = await Track.create(req.body);
        // respond new track data
        res.status(201).json({ track });
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: 'failed to create track!' });
    }
});

// GET + /tracks/
router.get('/', async (req, res) => {
    try {
        const tracks = await Track.find();
        res.status(200).json({ tracks })
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: "Failed to get tracks" });
    }
});

// GET + /tracks/123
router.get('/:id', async (req, res) => {
    try {
        // Get the id from the req.params
        const { id } = req.params
        // Use the model to find by id
        const track = await Track.findById(id);
        // If we don't get a track, respond with 404
        if (!track) {
            res.status(404).json({ error: "track not found" });
        } else {
            // Else: Send 200 with track
            res.status(200).json({ track });
        }

    } catch (err) {
        console.log(err);
        res.status(500).json({ err: "Failed to get track" });
    }
});

// DELETE + /tracks/123
router.delete('/:id', async (req, res) => {
    try {
        // Get the id from params
        const { id } = req.params;
        // Get the id of track then delete it by its id
        const track = await Track.findByIdAndDelete(id);
        // If there is no track, then send 404 error
        if (!track) {
            res.status(404).json({ err: "track not found" });
        }
        else {
            // Else send 200 msg to say deleted, use status 204 if you don't send any data
            res.status(200).json({ message: "track deleted successfully" });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ err: "Failed to delete track" });
    }
});

// PUT + /tracks/123
router.put("/:id", async (req, res) => {
    try {
        // Get the id from the req.params
        const { id } = req.params;
        // Get the id of track then delete it by its id 
        const track = await Track.findByIdAndUpdate(id, req.body, {new: true});
        // If the track doesn't exist, send 404 msg 
        if (!track) {
            res.status(404).json({ err: "track not found" });
        } else {
        // Else send 200 msg
            res.status(200).json({ track });
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({ err: "Failed to updated track" });
    }
})

// export the router
module.exports = router;