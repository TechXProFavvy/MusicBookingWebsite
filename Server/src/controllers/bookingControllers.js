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
    throw new Error(`Error: ${error}`);
  }
};

export const postNewBooking = async (req, res, next) => {
  const { ev_date, event, time, location, n_days, invitor, invitor_phone } =
    await req.body;

  if (!ev_date || !event || !time || !invitor || !invitor_phone)
    return res.status(400).send("Please enter the full event information");
  try {
    let newEvent = {
      id: uid(),
      ev_date: ev_date,
      event: event.trim(),
      time: time,
      location: location.trim(),
      n_days: n_days,
      invitor: invitor,
      invitor_phone: invitor_phone,
      booked_Date: new Date().toLocaleDateString(),
      booked_time: new Date().toLocaleTimeString(),
    };
    let existingBooking = db.bookings.find((booked) => {
      return (
        (booked.event === newEvent.event) &
        (booked.invitor_phone === newEvent.invitor_phone) &
        (booked.ev_date === newEvent.ev_date)
      );
    });
    if (existingBooking) return res.status(400).send("Booking Already Exists");

    db.bookings.push(newEvent);
    saveToDatabase();
    res.json({
      message: "Booking Created Successfully",
      data: publicUser(newEvent),
    });

    // accounts

    let newAccount = {
      id: uid(),
      userId: newEvent.id,
      phone: invitor_phone,
      name: invitor,
    };
    let existing = db.bookings.find((account) => new Set(account.phone));
    if (existing)
      return res.send("Created booking but phone number already exists");
    await db.accounts.push(newAccount);
    saveToDatabase();
    return res
      .status(201)
      .json({ message: "Booked Successfully!", data: publicUser(newEvent) });
  } catch (err) {
    throw new Error(`Error: ${err}`);
  }
  next();
};
