import mongoose from 'mongoose';

// IMPORTANT: In a real application, you must use a library like 'bcrypt' 
// to hash the password before saving it. This simplified schema stores a plain string.

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: { // ⚠️ Will store the hashed password in a production app
        type: String,
        required: true
    },
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    institution: {
        type: String,
        required: true
    },
    course: {
        type: String
    },
    yearOfStudy: {
        type: Number
    },
    // You might add a field for profile picture URL or other dashboard data
    avatarUrl: {
        type: String
    }
}, {
    timestamps: true // Adds createdAt and updatedAt fields
});

const User = mongoose.model('User', userSchema);
export default User;