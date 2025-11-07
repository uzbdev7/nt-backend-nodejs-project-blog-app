import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { Blog } from "./models/blog.js"; 

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "../public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Bosh sahifa
app.get("/", (req, res) => res.render("pages/index"));

// About sahifasi
app.get("/about", (req, res) => res.render("pages/about"));

// Bloglar ro‘yxati
app.get("/blog", async (req, res) => {
  const blogs = await Blog.find({});
  res.render("pages/blog", { blogs });
});

// Yangi blog qo‘shish
app.get("/blog/new", (req, res) => res.render("pages/new"));

// Blog tahrirlash
app.get("/blog/edit/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  res.render("pages/blog_edit", { blog });
});

// Bitta blog
app.get("/blog/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  res.render("pages/blog_one", { blog });
});

// Blog yaratish
app.post("/blog", async (req, res) => {
  await Blog.create(req.body);
  res.redirect("/blog");
});

// Blog yangilash
app.post("/blog/:id", async (req, res) => {
  await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.redirect("/blog");
});

export default app;
