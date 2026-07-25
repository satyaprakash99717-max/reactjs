export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  experience: number;
  rating: number;
  consultationFee: number;
  availableSlots: string[];
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  fee: number;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  paymentStatus: "pending" | "paid";
}

export interface Payment {
  id: string;
  appointmentId: string;
  amount: number;
  method: string;
  status: "pending" | "completed" | "failed";
  timestamp: string;
}
