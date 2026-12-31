import { Routes, Route } from "react-router-dom";
import { Home } from "../Main/Home";
export const Content = () => {
  return (
    <div className="content">
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
};
