import app from "./app.js";
import { config } from "./config/env.js";

app.listen(config.port, () => {
    console.log("--------------------");
    console.log("Shemiring  Restaurant");
    console.log("--------------------");

    console.log(`Server running at http://localhost:$(config.poirt)`);

    console.log(`Environment: $(config.nodeEnv)`);

    console.log("API is ready.");
});