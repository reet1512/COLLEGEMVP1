import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/college-notes';

console.log('🔍 Testing MongoDB connection...');
console.log('📍 Connection URI:', MONGODB_URI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:****@'));

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('✅ MongoDB connection successful!');
        console.log('📊 Database:', mongoose.connection.name);
        console.log('🌐 Host:', mongoose.connection.host);
        console.log('🔌 Port:', mongoose.connection.port);
        console.log('\n✨ Your MongoDB is configured correctly!');
        process.exit(0);
    })
    .catch((error) => {
        console.error('❌ MongoDB connection failed!');
        console.error('Error:', error.message);
        console.log('\n📖 Please check MONGODB_SETUP.md for setup instructions');
        process.exit(1);
    });
