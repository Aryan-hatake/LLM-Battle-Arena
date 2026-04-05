import app from "./src/app.js";
import app_config from "./src/config/config.js";
const port = app_config.PORT;
app.listen(port, () => {
    console.log("Server is running on port", port);
});
//# sourceMappingURL=server.js.map