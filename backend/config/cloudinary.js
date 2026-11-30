
import { v2 as cloudinary } from "cloudinary";
import "dotenv/config";

const connectCloudinary = async () => {
    try {
        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_SECRET_KEY
        });

        if (
            !process.env.CLOUDINARY_NAME ||
            !process.env.CLOUDINARY_API_KEY ||
            !process.env.CLOUDINARY_SECRET_KEY
        ) {
            throw new Error("Cloudinary environment variables are missing");
        }

        console.log("Cloudinary credentials loaded successfully");

        const result = await cloudinary.api.ping();

        console.log("Cloudinary connection successful:", result);

    } catch (error) {
        console.log("Cloudinary connection error:", error.message);
    }
};

connectCloudinary();

export default connectCloudinary;
