import { useState } from "react";
import "../Styles/bookform.css";
export const Book = () => {
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    ev_date: "",
    event: "",
    time: "",
    location: "",
    n_days: "",
    invitor: "",
    invitor_phone: "",
  });

  const handleChange = (e) => {
    let { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const apiReq = await fetch(
        "https://music-booking-website.vercel.app/book",

        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );
      if (!apiReq.ok) return;

      const data = await apiReq.json();
      alert("success!");
      return data;
    } catch (err) {
      alert(err);
      console.log(err);
    } finally {
      setLoading(false);
    }

    console.log(formData);
    setFormData({
      ev_date: "",
      event: "",
      time: "",
      location: "",
      n_days: "",
      invitor: "",
      invitor_phone: "",
    });
  };
  return (
    <div className="Book-form">
      <form>
        <section>
          <h1>fill the form</h1>
        </section>
        <section>
          <label htmlFor="ev_date">Event-Date</label>
          <input
            type="date"
            id="date"
            name="ev_date"
            value={formData.ev_date}
            onChange={handleChange}
          />
        </section>
        <section>
          <label htmlFor="event">Event</label>
          <input
            type="text"
            id="event"
            name="event"
            value={formData.event}
            onChange={handleChange}
          />
        </section>
        <section>
          <label htmlFor="event-time">time</label>
          <input
            type="time"
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
          />
        </section>
        <section>
          <label htmlFor="location">location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
          />
        </section>
        <section>
          <label htmlFor="day">days</label>
          <input
            type="number"
            id="day"
            name="n_days"
            maxLength={2}
            value={formData.n_days}
            onChange={handleChange}
          />
        </section>
        <section>
          <label htmlFor="invitor">invitor</label>
          <input
            type="text"
            id="invitor"
            name="invitor"
            value={formData.invitor}
            onChange={handleChange}
          />
        </section>
        <section>
          <label htmlFor="phone">phone</label>
          <input
            type="tel"
            id="phone"
            name="invitor_phone"
            maxLength={11}
            value={formData.invitor_phone}
            onChange={handleChange}
          />
        </section>
        <section>
          <button onClick={handleSubmit}>
            {loading ? "Sending" : "Book ..."}
          </button>
        </section>
      </form>
    </div>
  );
};
