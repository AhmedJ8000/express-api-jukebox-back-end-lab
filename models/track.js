// models/pet.js
//require the mongoose schema
const mongoose = require('mongoose');

// create the mongoose schema
const trackSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  artist: {
    type: String
  }
});

// initialize the mongoose model

const Track = mongoose.model('Track', trackSchema);

// export the model

module.exports = Track;