import { Schema, model } from "mongoose";

const UploadSchema = new Schema(
    {
        originalNmae: { type: String },
        fileName: { type: String },
        mimetype: { type: String },
        path: { type: String },
        size: { type: Number },
    },
    { timestamps: true, versionKey: false }
);

export default model("Upload", UploadSchema);
