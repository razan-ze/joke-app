import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs"); 
}); 
app.get("/joke", async (req, res) => {
  const category = req.query.category || "Any";
  try {
    const response = await axios.get(`https://v2.jokeapi.dev/joke/${category}`);
    res.render("result.ejs", { joke: response.data });
  } catch (error) {
    res.render("result.ejs", { joke: { error: true } });
  }
});



app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
})
