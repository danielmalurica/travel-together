import app from "./app";
import { verifyConnection } from "./config/db";
import { env } from "./config/env";


app.listen(env.PORT, () => {
    console.log(`Server started on port ${env.PORT}`);
    verifyConnection();
});
