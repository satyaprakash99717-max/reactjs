
import React, { useState } from "react";
import Card from "./Card"
import Doctor from "./doctor";

const  Services = () => {

  const [showCherry, setShowCherry] = useState(false);
  
  const [addPatient, setPatient]  = useState(
    <div className="bg-white shadow-md rounded-lg p-4   ">
          <h3 className="text-lg font-semibold text-red-600 mb-2">
            Bed D-204 (Emergency)
          </h3>
          <p><span className="font-medium">Name:</span> Jane Doe</p>
          <p><span className="font-medium">Condition:</span> Pneumonia</p>
          <p><span className="font-medium">Doctor:</span> Dr. Mehta</p>
          <p><span className="font-medium">Date:</span> 2026-02-10</p>
          <p><span className="font-medium">Age/Sex:</span> 42 · Female</p>
        </div>
  );
  const [incease,startIncrease] = useState(2);


  return (
    <>
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Ward Overview</h2>
      <div className=" absolute right-2 ">
          <button 
          onClick={()=> setPatient(addPatient)}
          onClick={()=> startIncrease(incease+1)}
          className="bg-black text-amber-50 rounded-2xl p-2 hover:bg-red-800 "
          >
            + Add New Patient
          </button>
         
        </div>
      <p className="text-gray-600">Hello, satya</p>
      
      <p className="text-gray-600 mb-4">{incease} patients under care</p>
      
      
      
       

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by patient name or bed number"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
       
 
      </div>

    

      <div className="grid gap-6 grid-cols-3 ">
        {/* Patient Card 1 */}
        <div className="bg-white shadow-md rounded-lg p-4 border border-gray-200">
          <h3 className="text-lg font-semibold text-green-600 mb-2">
            Bed B-204 (Stable)
          </h3>
          <p><span className="font-medium">Name:</span> Rohit</p>
          <p><span className="font-medium">Condition:</span> Typhoid</p>
          <p><span className="font-medium">Date:</span> 2026-01-12</p>
          <p><span className="font-medium">Age/Sex:</span> 36 · Male</p>
        </div>
        
        {/* Patient Card 2 */}
        <div className="bg-white shadow-md rounded-lg p-4   ">
          <h3 className="text-lg font-semibold text-red-600 mb-2">
            Bed D-204 (Emergency)
          </h3>
          <p><span className="font-medium">Name:</span> Jane Doe</p>
          <p><span className="font-medium">Condition:</span> Pneumonia</p>
          <p><span className="font-medium">Doctor:</span> Dr. Mehta</p>
          <p><span className="font-medium">Date:</span> 2026-02-10</p>
          <p><span className="font-medium">Age/Sex:</span> 42 · Female</p>
        </div>
         {/* Add Patient Default */}
          {addPatient}
      </div>

      {/* Heart Icon to toggle Cherry */}
      <div className="flex right-0 fixed bottom-8  space-x-2">
        <button
          onClick={() => setShowCherry(!showCherry)}
          className="p-3  fixed right-2 bottom-5 justify-center items-center rounded-full bg-green-200 hover:dark:bg-green-500 transition "
        >
           <svg
                  
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="white"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <path d="M20.8 7.6a5.5 5.5 0 0 0-9.8-1.3 5.5 5.5 0 0 0-9.8 1.3c0 6.4 9.8 12.8 9.8 12.8S20.8 14 20.8 7.6Z" />
                </svg>
                 
        </button>
        {/* Cherry Assistant Card */}
       
        {showCherry && (
        <div className="mr-10 w-60 h-100 bg-white shadow-lg rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-blue-600 mb-4">
            Cherry — Your Medical AI Friend
          </h3>
          <div className="bg-gray-100 p-4 rounded-lg mb-3">
            <p>Hi, I’m Cherry — your medical AI friend. Describe a symptom or
              situation and I’ll suggest suitable medicines and next steps</p>
            <input className="text-gray-700 w-full py-2 px-2 h-full" type="text">
             
            </input>
          </div>
          <small className="text-gray-500">
            Cherry may be inaccurate. Always verify with the attending doctor.
          </small>
        </div>
      )}
      </div>

      
      
    </div>
      </>
  
  )
}

export default  Services