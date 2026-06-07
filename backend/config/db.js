const mongoose = require('mongoose');

// Function to connect to MongoDB Database
const connectDB = async () => {
    try {
        // Retrieve connection URI from environment variables or use fallback local URI
        // Using 127.0.0.1 instead of 'localhost' prevents IPv6 resolution issues on some machines
        const connURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student-management-db';
        
        console.log(`Connecting to MongoDB...`);
        
        const conn = await mongoose.connect(connURI);
        
        console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Database Connection Error: ${error.message}`);
        // Exit process with failure code 1
        process.exit(1);
    }
};

module.exports = connectDB;
