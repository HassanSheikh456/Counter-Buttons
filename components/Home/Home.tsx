"use client";
import React from "react";
import { useState } from "react";

const Home = () => {
  const [counter, setCounter] = useState(0);

  const addValue = (): void => {
    if (counter < 20) {
      setCounter(counter + 1);
    } else {
      alert("Counter value is already at maximum (20)");
    }

  };

  const removeVal = (): void => {
    if (counter > 0) {
      setCounter(counter - 1);
    } else {
      alert("Counter value is already at minimum (0)");
    }

  };

  return (
    <div className="flex flex-col items-center justify-center h-screen font-bold">
      <h1 className="text-4xl text-gray-200/50">Chai aur React</h1>
      <h2 className="text-xl m-2 text-bold text-gray-200/50">
        Counter Value: {counter}
      </h2>
      <button
        onClick={addValue}
        className="bg-gray-500/20 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Add value
      </button>
      <button
        onClick={removeVal}
        className="bg-gray-500/20 mt-2 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Remove value
      </button>
    </div>
  );
};

export default Home;
