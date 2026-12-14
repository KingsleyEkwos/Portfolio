import "./App.css";
import Home from "./Components/Home";
import About from "./Components/About";
import Projects from "./Components/projects";
import Contact from "./Components/Contact";
import Nav from "./Components/Nav";
import { Route, Router, Routes } from "react-router-dom";
import Work from "./Components/Work";
import ScrollToTop from "./Components/ScrollToTop";
import ScrollImages from "./Components/ScrollImages";
import ScrollRise from "./Components/ScrollRise";

const App = () => {
  return (
    <div className="App">
      <ScrollToTop />
      <ScrollImages />
      <ScrollRise />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/about" element={<About />} />
        <Route path="/project/:name" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>{" "}
    </div>
  );
};

export default App;
