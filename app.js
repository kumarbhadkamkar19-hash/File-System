const express = require("express");
const morgan = require("morgan");
const chalk = require("chalk");
const fs = require("fs");

const app = express();

app.set("view engine", "ejs");
app.use(morgan("dev")); //Morgan is a middleware that logs HTTP requests (GET, POST, status, time).
app.use(express.urlencoded({ extended: true }));

// HOME – List files + Add file
app.get("/", (req, res) => {
  fs.readdir("./files", (err, files) => {
    if (err) files = [];
    res.render("index", { files });
  });
});

// CREATE FILE
app.post("/", (req, res) => {
  const { filename, data } = req.body;
  if (!filename) return res.redirect("/");

  fs.writeFile(`./files/${filename}.txt`, data, () => {
    res.redirect("/");
  });
});

// READ FILE
app.get("/file/:filename", (req, res) => {
  const { filename } = req.params;

  fs.readFile(`./files/${filename}`, "utf-8", (err, data) => {
    res.render("file", {
      filename,
      file_data: err ? "" : data,
    });
  });
});

// UPDATE FILE
app.post("/file/:filename", (req, res) => {
  const { filename, data } = req.body;

  fs.writeFile(`./files/${filename}`, data, () => {
    res.redirect(`/file/${filename}`);
  });
});
// DELETE FILE
app.post("/file/delete/:filename", (req, res) => {
  const { filename } = req.params;

  fs.unlink(`./files/${filename}`, (err) => {
    if (err) {
      console.log(err);
    }
    res.redirect("/");
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running at ");
  console.log(chalk.blueBright(`http://localhost:${PORT}`));
});
