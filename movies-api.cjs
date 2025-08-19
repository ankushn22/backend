// movies-api.cjs
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// Demo movies (dummy links)
const movies = [
  {
    id: 1,
    title: "Big Buck Bunny",
    poster: "https://peach.blender.org/wp-content/uploads/title_anouncement.jpg",
    url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8"
  },
  {
    id: 2,
    title: "Sintel",
    poster: "https://upload.wikimedia.org/wikipedia/commons/6/66/Sintel_poster.jpg",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
  }
];

app.get("/movies", (req, res) => {
  res.json(movies);
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Movies API running on port ${PORT}`));
