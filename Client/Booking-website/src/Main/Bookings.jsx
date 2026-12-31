import { useState, useEffect } from "react";
import "../Styles/booking.css";
import { FaShippingFast, FaSpinner } from "react-icons/fa";
export const Bookings = () => {
  const [loading, setLoading] = useState(true);
  const [bookedEvents, setBookedEvents] = useState([]);
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        let request = await fetch(
          "https://music-booking-website.vercel.app/book",
        );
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

  const handleAction = (e) => {
    if (e.target.textContent === "Accept") e.target.textContent = "Done";
  };

  if (loading)
    return (
      <p className="loading">
        loading <FaSpinner />
      </p>
    );
  if (!bookedEvents) return <p>No booked events</p>;

  return (
    <div className="event-container">
      <div className="ecount">
        <h3>{bookedEvents.data.length}</h3>
      </div>
      <div className="event-table">
        <table>
          <caption>Booked Events</caption>
          <thead>
            <tr>
              <th>Event-Date</th>
              <th>Event ({bookedEvents.data.length})</th>
              <th>Time</th>
              <th>Location</th>
              <th>Days</th>
              <th>Invitor</th>
              <th>Phone of invitor</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {bookedEvents.data.map((ev, i) => {
              return (
                <tr key={i}>
                  <td>{ev.ev_date}</td>
                  <td>{ev.event}</td>
                  <td>{ev.time}</td>
                  <td>{ev.location}</td>
                  <td>{ev.n_days}</td>
                  <td>{ev.invitor}</td>
                  <td>{ev.invitor_phone}</td>
                  <td className="action">
                    <button className="accept" onClick={handleAction}>
                      accept
                    </button>
                    <button className="reject">reject</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="event-card">
        {bookedEvents.data.map((ev, i) => {
          return (
            <ul key={i}>
              <li>
                <h2>Event-Date</h2> {ev.ev_date}
              </li>
              <li>
                <h2>Event</h2> {ev.event}
              </li>
              <li>
                <h2>Time</h2>
                {ev.time}
              </li>
              <li>
                <h2>Location</h2>
                {ev.location}
              </li>
              <li>
                <h2>Days</h2>
                {ev.n_days}
              </li>
              <li>
                <h2>Invitor</h2>
                {ev.invitor}
              </li>
              <li>
                {" "}
                <h2>Call-Line</h2>
                {ev.invitor_phone}
              </li>
              <li className="action">
                <h2>Action</h2>
                <button className="reject" onClick={handleAction}>
                  reject
                </button>
              </li>
            </ul>
          );
        })}
      </div>
    </div>
  );
};
