import { app } from "./app";
import { env } from "./config/env";

const serverConnection = async () => {
    app.listen(env.PORT, (err) => {
        if (err) {
            console.error("Failed to connect to the server:", err);
            process.exit(1);
        }
        console.log(`Server is running on http://localhost:${env.PORT}`);
    })
};

serverConnection();