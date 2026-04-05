import { config } from "dotenv";
type config = {
    PORT: number;
    GEMINI_API_KEY: string;
    MISTRAL_API_KEY: string;
    COHERE_API_KEY: string;
};
declare const app_config: config;
export default app_config;
//# sourceMappingURL=config.d.ts.map