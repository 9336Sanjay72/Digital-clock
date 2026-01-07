import { useEffect, useState } from "react";
import './App.css';

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (!show) return;

    const intervalId = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(intervalId);
  }, [show]);

  return (
    <div className="clock-wrapper">
      <button className="toggle-btn" onClick={() => setShow(!show)}>
        {show ? "Turn Off" : "Turn On"}
      </button>

      {show && (
        <div className="clock-container">
          <div className="clock-glass">
            <span className="label">DIGITAL TIME</span>
            <div className="time-display">{time}</div>
            <div className="status-bar">
              <span className="dot"></span> LIVE
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Clock;


 // this is simple react project which is created by me 
 
// import { useEffect, useState } from "react";
// import './App.css'
// function Clock(){
// const[time,setTime]=useState(new Date().toLocaleTimeString());
// const[show,setShow]=useState(true);

// useEffect(()=>{

//   if(!show)return;
  
//   const intervalId=setInterval(()=>{
//     setTime(new Date().toLocaleTimeString())
//     },1000);
//     console.log("hii")

//     return()=>{
//       clearInterval(intervalId);
//     }
// },[show]);

// return(
//     <>
// <button className="my-custom-button" onClick={() => { setShow(!show) }}>{show ? "hide" : "show"}</button>
//   <br />
//   <br />
//     {
//     show && <button style={{backgroundColor: "black", color:"white" }}> clock timing is : {time}</button>
//   }  </>
// )
// }
// export default Clock;