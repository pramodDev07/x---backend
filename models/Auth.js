const mongoose = require('mongoose');
const { Schema } = mongoose;

const authSchema = new Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  birthDate: { type: String, required: true}
});

exports.User = mongoose.model('User', authSchema);