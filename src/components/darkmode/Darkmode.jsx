import React, { useEffect, useState } from "react";
import { MdOutlineWbSunny } from "react-icons/md";
import "./Darkmode.css";
import { IoMoonOutline } from "react-icons/io5";

const Darkmode = () => {
  const [mode, setMode] = useState("darkmode");
  function toggle() {
    mode === "darkmode" ? setMode("lightmode") : setMode("darkmode");
  }

  useEffect(() => {
    document.body.className=mode
  },[mode])
  
  return (
    <div>
      <button className="darkmodebtn"
        onClick={() => {
          toggle();
          console.log(mode);
        }}
      >
        {mode === "darkmode" ? <MdOutlineWbSunny /> : <IoMoonOutline />}
      </button>
    </div>
  );
};

export default Darkmode;
