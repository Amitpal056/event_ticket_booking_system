// Connect to MongoDB before opening the HTTP server.
const connecDB = require("./config/mongoDB");
const app = require("./app");


connecDB().then(() => {
  app.listen(process.env.PORT, () => {
    console.log("server is listening on port 3000");
  });
});
