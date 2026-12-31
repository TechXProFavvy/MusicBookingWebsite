import express from "express";
import cors from "cors";
import { config } from "dotenv";
import { router } from "./src/Routes/routes.js";
config();
const app = express();
const PORT = process.env.PORT || 6500;

const ORIGIN = {
  origin: [
    "http://localhost:5173/",
    "https://music-booking-website.netlify.app",
  ],
  Credential: true,
};

app.use(cors(ORIGIN));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/book", router);

app.listen(PORT, () => {
  console.log(`App is running on PORT ${PORT}`);
});
