import multer from "multer";
import { extname, join } from "path";
import { mkdirSync, existsSync } from "fs";
import { v4 } from "uuid";

const uploadDir = join(process.cwd(), "../uploads");

const IMAGE_MIME_TYPES = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
const VIDEO_MIME_TYPES = ["video/mp4", "video/mpeg", "video/quicktime"];

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        let folder = "";

        if (IMAGE_MIME_TYPES.includes(file.mimetype)) {
            folder = "images";
        } else if (VIDEO_MIME_TYPES.includes(file.mimetype)) {
            folder = "videos";
        } else {
            return cb(new Error("yaroqsiz file turi"));
        }

        const uploadPath = join(uploadDir, folder);

        if (!existsSync(uploadPath)) {
            mkdirSync(uploadPath, { recursive: true });
        }

        cb(null, uploadPath);
    },

    filename: function (req, file, cb) {
        const ext = extname(file.originalname);
        const filename = `${v4()}-${file.originalname}`;
        cb(null, filename);
    },
});

const fileFilter = (req, file, cb) => {
    if (
        IMAGE_MIME_TYPES.includes(file.mimetype) ||
        VIDEO_MIME_TYPES.includes(file.mimetype)
    ) {
        cb(null, true);
    } else {
        cb(new Error("rasm va video yuklanbishi mumkin "));
    }
};

const limits = {
    fileSize: 5 * 1024 * 1024,
    files: 5,
};

const upload = multer({ storage, fileFilter, limits });

export const uploadSingle = upload.single("media"); // bitta fayl
export const uploadArray = upload.array("media", 5); // bir nechta fayl (media[])
export const uploadFields = upload.fields([
    { name: "images", maxCount: 3 },
    { name: "videos", maxCount: 2 },
]);
