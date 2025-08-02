import { Router } from "express";

import {uploadArray, uploadFields, uploadSingle} from '../middleware/file-upload.js'
import controller from "../controllers/Upload.controller.js";

const router = Router();
router
	// 1. Bitta fayl yuklash
    .post("/upload/single", uploadSingle, controller.create)
    // 2. Bir nechta fayl (bir xil nomli input: media[])
    .post("/upload/multiple", uploadArray, controller.create)
    // 3. Turli nomdagi fayllar (images[], videos[])
    .post("/upload/mixed", uploadFields, controller.create)

    .get('/', controller.getAll)
    .get('/:id', controller.getById)

    .delete('/:id', controller.delete)

	export default router;
