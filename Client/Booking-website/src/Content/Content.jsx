import { Routes, Route } from "react-router-dom";
import { Home } from "../Main/Home";
import { Terms } from "../Main/Terms";
import { Bookings } from "../Main/Bookings";
import { Book } from "../Main/Book";
export const Content = () => {
  return (
    <div className="content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/book" element={<Book />} />
        <Route path="/bookings" element={<Bookings />} />
      </Routes>
    </div>
  );
};
