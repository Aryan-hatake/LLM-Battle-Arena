import { config } from "dotenv";
config();
const app_config = {
    PORT: Number(process.env.PORT) || NaN,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || "",
    MISTRAL_API_KEY: process.env.MISTRAL_API_KEY || "",
    COHERE_API_KEY: process.env.COHERE_API_KEY || "",
};
export default app_config;
//# sourceMappingURL=config.js.map