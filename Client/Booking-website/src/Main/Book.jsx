import '../Styles/bookform.css'
export const Book = () => {
  return (
    <div className="Book-form">
      <form>
        <section>
          <h1>fill the form</h1>
        </section>
        <section>
          <label htmlFor="ev_date">Event-Date</label>
          <input type="date" id="date" name="ev_date" />
        </section>
        <section>
          <label htmlFor="event">Event</label>
          <input type="text" id="event" name="event" />
        </section>
        <section>
          <label htmlFor="event-time">time</label>
          <input type="time" id="time" name="time" />
        </section>
        <section>
          <label htmlFor="location">location</label>
          <input type="text" id="location" name="location" />
        </section>
        <section>
          <label htmlFor="day">days</label>
          <input type="number" id="day" name="day" maxLength={2} />
        </section>
        <section>
          <label htmlFor="invitor">invitor</label>
          <input type="text" id="invitor" name="invitor" />
        </section>
        <section>
          <label htmlFor="phone">phone</label>
          <input type="tel" id="phone" name="phone" maxLength={11} />
        </section>
        <section>
          <button>Book</button>
        </section>
      </form>
    </div>
  );
};
