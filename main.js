import app from "./src/server.js";
import { connectDB } from "./config/db.js";

const bootstrap = async () => {
  try {
    await connectDB();

    app.listen(3000, () => {
      console.log("Server is listening on port 3000");
    });
  } catch (e) {
    console.error(e);
    throw new Error(e);
  }
};

bootstrap();