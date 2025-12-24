import React, { useState } from "react";
import logo from "../assets/logo.png";
const Home = () => {
  const [size,setSize] = useState(100);

  function inc() {
    if (size < 500) {
      setSize(size + 50);
    }
  }
  function dec() {
    if (size > 50) {
      setSize(size - 50);
    }
  }

  return (
    <>
      <h1>Image</h1>
      <button onClick={inc}>+</button>
      <button onClick={dec}>-</button> <br />
      <img src={logo} alt="" height={`${size}px`} />
    </>
  );
};

export default Home;