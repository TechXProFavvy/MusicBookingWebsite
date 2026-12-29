import { Router } from "express";
import {
  getAllBookings,
  postNewBooking,
} from "../controllers/bookingControllers.js";

export const router = Router();

router.get("/", getAllBookings);
router.post("/", postNewBooking);
