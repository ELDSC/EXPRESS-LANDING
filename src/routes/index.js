import { Router } from "express";
const router = Router();

router.get("/", (req, res) => {
  res.render("index", { title: "My first Website with EJS" }); //Aqui hace referencia a la carpeta views -> index.ejs
});

router.get("/about", (req, res) => {
  res.render("about", { title: "About Me" }); //Aqui hace referencia a la carpeta views -> about.ejs
});

router.get("/contact", (req, res) => {
  res.render("contact", { title: "Contact Page" }); //Aqui hace referencia a la carpeta views -> contact.ejs
});

export default router;
