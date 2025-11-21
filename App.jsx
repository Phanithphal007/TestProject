import React from "react";
import { Link } from "react-router-dom";
import AppRouter from "./Page/AppRouter";

const App = () => {
  return (
    <div>
      <div className=" w-full  bg-blue-400 flex justify-center gap-[30px]  ">
        <Link to="/home">Home</Link>
        <Link to="/about">about</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <AppRouter />
    </div>
  );
};

export default App;
