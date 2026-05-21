const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 4173;

app.use(express.static(__dirname));

app.get("*", (_request, response) => {
  response.sendFile(path.join(__dirname, "index.html"));
});

app.listen(port, () => {
  console.log(`PulseX running on port ${port}`);
});
