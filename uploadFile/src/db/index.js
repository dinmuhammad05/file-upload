import { connect } from "mongoose";

import config from '../config/index.js';

export const connectDB = async()=>{
	try {
		await connect(config.MONGO_URI)
		console.log('database-ga muvvafaqiyatli ulandi!!');
		
	} catch (error) {
		console.log(`databasega ulanishda xatolik bo'ldi: ${error.message}`);
		
	}
}