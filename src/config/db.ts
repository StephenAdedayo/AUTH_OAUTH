import mongoose from "mongoose";

export async function connectDB() {
    
    try {
        await mongoose.connect(process.env.MONGODB_URI!)
        console.log('MongoDB connection is successfully established');
    } catch (error) {
        console.log('MongoDB connection error!');
        process.exit(1)
    }
}
