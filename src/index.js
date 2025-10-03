import { connectDB } from "./db/connection.js";
import { app } from "./app.js";

connectDB()
  .then(() => {
    app.listen(process.env.port, () => {
      console.log("App is listeling on port ", process.env.port);
    });
    app.on("error", (err) => {
      console.log(err);
      throw err;
    });
  })
  .catch((errr) => {
    console.log("error from connection ", errr);
    throw errr;
  });
