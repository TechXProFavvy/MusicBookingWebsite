import { db, saveToDatabase } from "../db.js";

const uid = () => crypto.randomUUID();
const publicUser = (u) => {
  return {
    ev_date: u.ev_date,
    event: u.event,
    time: u.time,
    location: u.location,
    n_days: u.n_days,
    invitor: u.invitor,
    invitor_phone: u.invitor_phone,
    booked_Date: u.booked_Date,
    booked_time: u.booked_time,
  };
};

export const getAllBookings = async (req, res, next) => {
  try {
    let data = await db.bookings;
    if (!data) return res.status(200).json({ message: "No bookings found" });
    const userData = data.map((data) => publicUser(data));

    return res.status(200).json({ data: userData });
  } catch (error) {
    next(error);
    throw new Error(`Error: ${error}`);
  }
};

export const postNewBooking = async (req, res, next) => {
  const { ev_date, event, time, location, n_days, invitor, invitor_phone } =
    req.body;

  if (!ev_date || !event || !time || !invitor || !invitor_phone) {
    return res.status(400).send("Please enter the full event information");
  }

  try {
    const newEvent = {
      id: uid(),
      ev_date,
      event: event.trim(),
      time,
      location: location ? location.trim() : "",
      n_days,
      invitor: invitor.trim(),
      invitor_phone: invitor_phone.trim(),
      booked_Date: new Date().toLocaleDateString(),
      booked_time: new Date().toLocaleTimeString(),
    };

    const existingBooking = db.bookings.find(
      (booked) =>
        (booked.event === newEvent.event &&
          booked.invitor_phone === newEvent.invitor_phone) ||
        booked.ev_date === newEvent.ev_date,
    );

    if (existingBooking) {
      return res.status(400).send("Booking Already Exists");
    }

    db.bookings.push(newEvent);

    // Check db.accounts for an existing phone number
    const existingAccount = db.accounts.find(
      (account) => account.phone === newEvent.invitor_phone,
    );

    if (existingAccount) {
      saveToDatabase();
      return res.status(201).json({
        message: "Created booking, phone number already has an account",
        data: publicUser(newEvent),
      });
    }

    const newAccount = {
      id: uid(),
      userId: newEvent.id,
      phone: newEvent.invitor_phone,
      name: newEvent.invitor,
    };

    db.accounts.push(newAccount);
    saveToDatabase();

    return res.status(201).json({
      message: "Booked Successfully!",
      data: publicUser(newEvent),
    });
  } catch (err) {
    return next(err);
  }
};
