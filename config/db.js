const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://fmobileakk6_db_user:2ulPI9HinZrWuKWI@cluster0.c2fybla.mongodb.net/')
    console.log('MongoDB ulandi ✅')
  } catch (error) {
    console.log('MongoDB error ❌', error.message)
    process.exit(1)
  }
}

module.exports = connectDB
