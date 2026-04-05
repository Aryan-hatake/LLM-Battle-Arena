import express from 'express';
import JudgeResult from './services/graph.ai.service.js';
const app = express();
app.use(express.json());
app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});
app.get("/result", async (req, res) => {
    const { problem } = req.body;
    const result = await JudgeResult(problem);
    res.status(200).json({ result });
});
export default app;
//# sourceMappingURL=app.js.map