import { useState, useEffect } from "react";
export const Bookings = () => {
  const [loading, setLoading] = useState(true);
  const [bookedEvents, setBookedEvents] = useState([]);
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        let request = await fetch("https://music-booking-website.vercel.app");
        let data = await request.json();
        if (!request.ok) return;
        setBookedEvents(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) return <p>loading</p>;

  return console.log(bookedEvents);
};
