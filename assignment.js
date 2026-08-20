import express from "express";
const app = express();

const port = 8000;

app.get("/home", (request, response) => {
  response.send("Welcome to the home page");
});

app.get("/contact-us", (request, response) => {
  response.send("Contact Us");
});

app.get("/about", (request, response) => {
  response.send("About Us");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
