import React, { useContext } from "react";
import "./ChatSection.css";
import Darkmode from "../darkmode/Darkmode";
import { LuSendHorizontal } from "react-icons/lu";
import { dataContext } from "../../context/UserContext";
import user from "../../assets/user.png";
import user2 from "../../assets/user2.jpg";
import ai from "../../assets/ai.png";

const ChatSection = () => {
  let {sent, input, setInput, showResult, resultData, recentPrompt, loading} = useContext(dataContext)
  return (
    <div className="chatSection">
      <div className="topsection">
        {!showResult ? <div className="headings">
          <span>HELLO YASH,</span>
          <span>I'm Your Own Assistant</span>
          <span>What can I help you..?</span>
          </div> : <div className="result">
          <div className="userbox">
            <img src={user2} alt="" width="70px" style={{borderRadius: '50px'}}/>
            <p>{recentPrompt}</p>
          </div>
          <div className="aibox">
            <img src={ai} alt="" width="60px" />
            {loading ? <div className="loader">
              <hr />
              <hr />
              <hr />
            </div> : <p>{resultData}</p>}
          </div>
          </div>}
      </div>

      <div className="bottomsection">
        <input type="text" placeholder="Enter a prompt" onChange={(e) => setInput(e.target.value)} value={input} />
        {input?<button id="sendbtn" onClick={() => {sent(input)}}><LuSendHorizontal /></button>:null}
        <Darkmode />
      </div>
    </div>
  );
};

export default ChatSection;
