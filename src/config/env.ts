import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT || 8000;
export const BASE_URL_WEB = process.env.BASE_URL_WEB || "http://localhost:3000";
