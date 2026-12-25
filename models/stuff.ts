import mongoose, { model, models } from "mongoose";

const staffSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    designation: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
        minlength: 10,
        maxlength: 15,
    },
    gender: {
        type: String,
        required: true,
        enum: ["Male", "Female", "Other"],
    },
    address: {
        type: String,
        required: true,
    },
    monthly_salary: {
        type: Number,
        required: true,
    },
}, {
    timestamps: true,
});

const Staff = models.Staff || model("Staff", staffSchema);
export default Staff;
