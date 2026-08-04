import express from "express";
import cors from "cors";
import dotenv from "dotenv";

 dotenv.config({ path: "./backend/.env" });

const app = express();
app.use(cors());

app.get("/news", async (req, res) => {
  try {
    const { country, category, page, pageSize } = req.query;

    const response = await fetch(
      `https://newsapi.org/v2/top-headlines?country=${country}&category=${category}&apiKey=${process.env.NEWS_API_KEY}&page=${page}&pageSize=${pageSize}`
    );

if (!response.ok) {
  throw new Error("Failed to fetch news");
}

const data = await response.json();
    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
});


app.listen(5001, () => {
  console.log("Server running on port 5001");
});