import { useState } from "react";

function App() {
  const [color, setColor] = useState("rgb(255 162 162)");

  return (
    <div
      className=" w-full h-screen text-3xl text-white font-bold text-center p-4"
      style={{ backgroundColor: color }}
    >
      hoi!
      <div className="gap-3 fixed flex flex-wrap justify-center bottom-12 bg-white rounded-2xl px-3 py-2 inset-x-0">
        <button
          className="rounded-full px-3 py-2 text-white text-2xl font-medium bg-red-600"
          onClick={() => {
            setColor("red");
          }}
        >
          Red
        </button>
        <button
          className="rounded-full px-3 py-2 text-white text-2xl font-medium bg-blue-600"
          onClick={() => {
            setColor("blue");
          }}
        >
          blue
        </button>
        <button
          className="rounded-full px-3 py-2 text-white text-2xl font-medium bg-green-600"
          onClick={() => {
            setColor("green");
          }}
        >
          green
        </button>
        <button
          className="rounded-full px-3 py-2 text-white text-2xl font-medium bg-black"
          onClick={() => {
            setColor("black");
          }}
        >
          black
        </button>
        <button
          className="rounded-full px-3 py-2 text-white text-2xl font-medium bg-yellow-600"
          onClick={() => {
            setColor("yellow");
          }}
        >
          yellow
        </button>
        <button
          className="rounded-full px-3 py-2 text-white text-2xl font-medium bg-orange-600"
          onClick={() => {
            setColor("orange");
          }}
        >
          orange
        </button>
      </div>
    </div>
  );
}

export default App;
