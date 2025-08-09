const express = require("express");
const app = express();

const Article = require("./models/Article");

//mongodb+srv://Eng_3bdo_7amed:<db_password>@cluster0.wzgjnmj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
const mongoose = require("mongoose");
const db_password = "ABDOalaa177213";
const uri = `mongodb+srv://Eng_3bdo_7amed:${db_password}@cluster0.wzgjnmj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
mongoose
  .connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("connected successfully to the database");
  })
  .catch((err) => {
    console.log(err);
  });

app.use(express.json()); // for parsing application/json -- req.body

app.get("/products", (req, res) => {
  res.send("productssss");
});

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/about", (req, res) => {
  res.send("about page");
});

app.get("/contact", (req, res) => {
  res.send("contact page");
});

app.get("/test", (req, res) => {
  res.send("contact test");
});

app.post("/post", (req, res) => {
  res.send("post post");
});

// Using path parameter  to find sum --- http://localhost:3000/add/10/20
app.get("/add/:num1/:num2", (req, res) => {
  req.params.num1 = parseInt(req.params.num1);
  req.params.num2 = parseInt(req.params.num2);
  res.send(` the total is ${req.params.num1 + req.params.num2}`);
});

// Using body parameter  to return value --- http://localhost:3000/data -- row 4
app.get("/data", (req, res) => {
  console.log(" req.body", req.body);
  res.send(req.body.name + " " + req.body.age);
});

// Using query parameter  to return value --- http://localhost:3000/helloName?name=ahmed
app.get("/helloName", (req, res) => {
  console.log(" req.query", req.query.name);
  res.send(req.query);
});

// return Json
app.get("/json", (req, res) => {
  res.json({
    name: req.body.name,
    age: req.body.age,
  });
});

/********************************************************************* */

app.post("/articles", async (req, res) => {
  try {
    const article = new Article(req.body);
    await article.save();
    res.send("Article created successfully");
    res.status(201).json(article);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/articles", async (req, res) => {
  try {
    const articles = await Article.find();
    res.status(200).json(articles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// get article by id
app.get("/articles/:id", async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }
    res.status(200).json(article);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/articles/:id", async (req, res) => {
  try {
    const article = await Article.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }
    res.status(200).json(article);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/articles/:id", async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log("listening on port 3000!!");
});
