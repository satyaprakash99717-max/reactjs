import { useDispatch, useSelector } from "react-redux";
import { Button } from "../ui/button";
import { removeDoctorProfile, setDoctorProfile } from "../Redux/slices/profileSlice";
import { useNavigate } from "react-router";
import { useEffect } from "react";
import AppointmentBooking from "./appointmentBooking";


const Profiles = () => {
    const navigate = useNavigate();
 const dispatch = useDispatch();

    const bookAppointment = (doctor) => {

        console.log(`Booking appointment with Dr. ${doctor.name}`);
        navigate("/appointment-booking", { state: { doctor } } || "/");
        
    }
    const doctorProfile = useSelector((state) => state.profile.doctorProfile);

     useEffect(() => {
    // Clean up the doctor profile when the component unmounts
    return () => {
      dispatch(removeDoctorProfile()); 
    };
  }, [dispatch]);

    
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h1 className="text-3xl font-bold mb-6">Doctor Profile</h1>
        {doctorProfile.length > 0 ? (
            <div className="bg-white p-6 rounded-lg shadow-md w-96">
                <img src={doctorProfile[0].image} alt={doctorProfile[0].name} className="w-full h-64 object-cover rounded-lg mb-4" />
                <h2 className="text-2xl font-semibold mb-2">{doctorProfile[0].name}</h2>
                <p className="text-gray-600 mb-2">Specialty: {doctorProfile[0].specialty}</p>
                <p className="text-gray-600 mb-2">Experience: {doctorProfile[0].experience} years</p>
                <p className="text-gray-600 mb-2">Rating: {doctorProfile[0].rating}</p>
                <p className="text-gray-600 mb-2">Consultation Fee: ${doctorProfile[0].consultationFee}</p>
                <Button className="w-full text-2xl bg-red-300 border-2 border-red-400 mt-4" onClick={() => bookAppointment(doctorProfile[0])}>
                    Book Appointment
                </Button>
            </div>
        ) : (
            <p className="text-gray-500">No doctor profile available.</p>
        )}
    </div>
  )
}

export default Profiles