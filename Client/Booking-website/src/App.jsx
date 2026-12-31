import "./App.css";
import { Routes, Route } from "react-router-dom";
import { NavbarMenu } from "./Navigation/Navbar";
import { Content } from "./Content/Content";


export default function App() {
  return (
    <div className="App">
      <NavbarMenu />;
      <Content />
    </div>
  );
}
