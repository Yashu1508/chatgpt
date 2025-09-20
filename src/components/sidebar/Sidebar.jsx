import React, { useContext, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { FaRegMessage } from "react-icons/fa6";
import { GiHamburgerMenu } from "react-icons/gi";
import "./Sidebar.css";
import { dataContext } from "../../context/UserContext";

const Sidebar = () => {
  const [extend, setExtend] = useState(false);
  const { sent, prevPrompt, newChat } = useContext(dataContext);
  async function loadPrevPrompt(prompt) {
    sent(prompt);
  }
  return (
    <>
      <div className="sidebar">
        <GiHamburgerMenu
          id="ham"
          onClick={() => {
            setExtend(!extend);
          }}
        />

        <div className="newchat" onClick={() => {newChat()}}>
          <FaPlus />
          {extend ? <p>New Chat</p> : null}
        </div>

        {(prevPrompt).map((item, index) => {
          return (
            <div className="recent" key={index} onClick={() => loadPrevPrompt(item)}>
              <FaRegMessage />
              {extend ? <p>{item.slice(0,10)+"..."}</p> : null}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Sidebar;
