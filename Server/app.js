import express from "express";
import cors from "cors";
import { config } from "dotenv";
import { router } from "./src/Routes/routes.js";
config();
const app = express();
const PORT = process.env.PORT || 6500;

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://netlify.app",
];

// Optional: Regex to allow Netlify branch/PR deploy previews
const netlifyPreviewRegex =
  /^https:\/\/[a-z0-9-]+--music-booking-website\.netlify\.app$/;

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. Postman, curl, mobile apps, server-to-server)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin) || netlifyPreviewRegex.test(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true, // Required if sending cookies or Authorization headers
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
// Handle preflight OPTIONS requests across all routes

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/book", router);

app.listen(PORT, () => {
  console.log(`App is running on PORT ${PORT}`);
});
