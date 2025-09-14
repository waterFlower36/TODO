import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header title="To do list" />
      <Content />
      <Footer />
    </div>
  );
}

export default App;
