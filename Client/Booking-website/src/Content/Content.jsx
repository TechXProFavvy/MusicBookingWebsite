import { Routes, Route } from "react-router-dom";
import { Home } from "../Main/Home";
import { Terms } from "../Main/Terms";
import { Music } from "../Main/Music";
import { Bookings } from "../Main/Bookings";
export const Content = () => {
  return (
    <div className="content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/music" element={<Music />} />
        <Route path="/bookings" element={<Bookings />} />
      </Routes>
    </div>
  );
};
