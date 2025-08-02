import { isValidObjectId } from "mongoose";
import Upload from "../models/fileUpload.model.js";

class UploadController {
    async create(req, res) {
        try {
            let savedFiles = [];

            // 1. Bitta fayl: upload.single()
            if (req.file) {
                const file = req.file;
                const saved = await Upload.create({
                    originalName: file.originalname,
                    fileName: file.filename,
                    mimetype: file.mimetype,
                    path: file.path,
                    size: file.size,
                });
                savedFiles.push(saved);
            }

            // 2. Bir nechta fayl: upload.array() yoki upload.fields()
            if (req.files) {
                if (Array.isArray(req.files)) {
                    for (const file of req.files) {
                        const saved = await Upload.create({
                            originalName: file.originalname,
                            fileName: file.filename,
                            mimetype: file.mimetype,
                            path: file.path,
                            size: file.size,
                        });
                        savedFiles.push(saved);
                    }
                }

                // Agar upload.fields() bo‘lsa: req.files = { images: [], videos: [] }
                else if (typeof req.files === "object") {
                    const allFiles = Object.values(req.files).flat();
                    for (const file of allFiles) {
                        const saved = await Upload.create({
                            originalName: file.originalname,
                            fileName: file.filename,
                            mimetype: file.mimetype,
                            path: file.path,
                            size: file.size,
                        });
                        savedFiles.push(saved);
                    }
                }
            }

            return res.status(201).json({
                statusCode: 201,
                message: "Fayl(lar) muvaffaqiyatli saqlandi",
                data: savedFiles,
            });
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || "internal server error",
            });
        }
    }

    async getAll(_, res) {
        try {
            const data = await Upload.find();

            return res.status(200).json({
                statusCode: 200,
                message: "success",
                data,
            });
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || "internal server error",
            });
        }
    }

    async getById(req, res) {
        try {
            const id = req.params?.id;

            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: "isvalid Object Id",
                });
            }

            const data = await Upload.findById(id);

            if (!data) {
                return res.status(404).json({
                    statusCode: 404,
                    message: "not found",
                });
            }

            return res.status(200).json({
                statusCode: 200,
                message: "success",
                data,
            });
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || "internal server error",
            });
        }
    }

    async delete(req, res) {
        try {
            const id = req.params?.id;
            if (!isValidObjectId(id)) {
                return res.status(400).json({
                    statusCode: 400,
                    message: "isvalid Object Id",
                });
            }

            const data = await Upload.findByIdAndDelete(id);

            if (!data) {
                return res.status(404).json({
                    statusCode: 404,
                    message: "not found",
                });
            }

            return res.status(200).json({
                statusCode: 200,
                message: "success",
                data:{}
            });
        } catch (error) {
            return res.status(500).json({
                statusCode: 500,
                message: error.message || "internal server error",
            });
        }
    }
}

export default new UploadController();
