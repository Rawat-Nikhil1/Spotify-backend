
const { log } = require('console');
const dns = require('dns');

dns.setServers([
    '8.8.8.8',
    '8.8.4.4'
]);

const mongoose = require('mongoose')


async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to DB");
    } catch (error) {
        console.error('Database connection error:', error);
    }
}


module.exports = connectDB

