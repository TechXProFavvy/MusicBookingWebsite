import { NavLink } from "react-router-dom";
import "../App.css";

export const NavbarMenu = () => {
  return (
    <header>
      <nav className="syne-logo">
        <h1>RoyalSounds-Pro</h1>
      </nav>
      <nav className="link">
        <NavLink to="/">home</NavLink>
        <NavLink to="/terms">terms</NavLink>
        <NavLink to="/music">music</NavLink>
        <NavLink to="/bookings">bookings</NavLink>
      </nav>
      <div className="user">guest</div>
    </header>
  );
};
