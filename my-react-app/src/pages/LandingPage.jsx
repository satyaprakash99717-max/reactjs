
import React, { useState } from "react";
// import Card from "./Card"
import Doctor from "./doctor";
// import { FaHeart } from "react-icons/fa";

const LandingPage = () => {

  const [showCherry, setShowCherry] = useState(false);
  

  return (
    <>
    <div>
      <video width="100%"
        height="360"
        autoPlay
        loop
        playbackrate="0.1"
          alt="Video" className="relative top-0"><source src="/q.mp4" type="video/mp4" /></video>
      <img  src="https://images.pexels.com/photos/5825500/pexels-photo-5825500.jpeg" alt="bg-image" className="w-full h-full object-cover " />
     <div className="absolute  top-0 left-0 w-full h-[130%] bg-black opacity-50 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-white"><img src="https://tse1.mm.bing.net/th/id/OIP.NqA1UzBOMZDGygKit8uq7QHaKm?w=1341&h=1920&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" className="h-32  w-50 ml-[100px]" />Welcome to Instant Care <br  /> Your Health, Our Priority</h1>
      </div>
    </div>
    <div className=" top-0 left-0 w-full h-full flex items-center justify-center">
     <Doctor />
    </div>
   
    
      </>
  
  )
}

export default LandingPage