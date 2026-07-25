import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import z from "zod";
import useAuth from "../hook/useAuth";


const registerSchema = z.object({
  name: z
  .string()
  .min(3, { message: "Name must be at least 3 characters" }),

  email: z
  .string()
  .email({ message: "Invalid email address" }),

  password: z
  .string()
  .min(6, { message: "Password must be at least 6 characters" })
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, { message: "Password must contain at least one uppercase letter, one lowercase letter, and one digit" }),

  confirmPassword: z
  .string()
  .min(6, { message: "Confirm Password must be at least 6 characters" }),
})
.refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
});


const Register = () => {
  const { register: registerUser } = useAuth();

 const Navigate= useNavigate();
  
const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver:zodResolver(registerSchema),
  });

  const submitHandler = (formData) => {
  const success = registerUser(formData);

  if (!success) {
    toast.error("Email already registered");
    return;
  }

  toast.success("Registration successful");
  reset();
  Navigate("/login");
};

  return (
    <div className="min-h-screen w-full bg-[#f5f1ea] p-3">
      <div className="mx-auto flex min-h-[calc(100vh-1.5rem)] overflow-hidden rounded-2xl shadow-[0_0_0_1px_rgba(0,0,0,0.03),0_20px_50px_rgba(0,0,0,0.12)]">
        {/* Left panel */}
        <div className=" lg:flex lg:w-1/2 flex-col justify-between bg-[#214f3d] px-12 py-10 text-white">
          <div>
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-white"
                >
                  <path d="M20.8 7.6a5.5 5.5 0 0 0-9.8-1.3 5.5 5.5 0 0 0-9.8 1.3c0 6.4 9.8 12.8 9.8 12.8S20.8 14 20.8 7.6Z" />
                </svg>
              </div>
              <div>
                <div className="text-[34px] leading-none font-extrabold tracking-[-0.04em] text-white">
                  Instant Care
                </div>
                <div className="mt-1 text-[14px] tracking-[0.35em] text-white/72">
                  HOSPITAL OS
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-[560px]">
            <div className="mb-7 text-[14px] tracking-[0.35em] text-white/65">
              A CALM PLACE FOR CRITICAL WORK
            </div>
            <h1 className="text-[74px] leading-[0.95] font-black tracking-[-0.07em] text-white">
              Bedside clarity,
              <br />
              in a <span className="text-[#d97c67]">single scan</span>.
            </h1>
            <p className="mt-8 max-w-[560px] text-[21px] leading-[1.6] text-white/78">
              Search by name or bed, scan a QR code, and let Cherry, your
              medical AI friend, suggest the right response in seconds.
            </p>
          </div>

          <div className="flex items-center gap-10 text-[18px] text-white/80">
            <div className="flex items-center gap-3">
              <span className="text-[22px]">⟡</span>
              <span>Clinical workflows</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[22px]">▢</span>
              <span>Role-based access</span>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="flex w-full lg:w-1/2 items-center justify-center bg-[#f7f4ee] px-6 py-10">
          <div className="w-full max-w-[670px] " >
            <div className="mb-8">
              <div className="text-[17px] tracking-[0.38em] text-[#7f7a73]">
                WELCOME
              </div>
              <h2 className="mt-4 text-[64px] leading-[0.95] font-black tracking-[-0.06em] text-[#1f1f1f]">
                Register to continue
              </h2>
            </div>

            <div className="rounded-[22px] bg-[#ece8e1] p-1">
              <div className="grid grid-cols-2 gap-0">
                <button className="rounded-[16px] bg-[#f8f5ef] py-4 text-[20px] font-medium text-[#232323] shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_3px_8px_rgba(0,0,0,0.08)]">
                  Staff
                </button>
                <button className="rounded-[16px] py-4 text-[20px] font-medium text-[#6f6a63]">
                  Host / Admin
                </button>
              </div>
            </div>

            <div className="my-8 flex items-center gap-4 text-[#8a847d]">
              <div className="h-px flex-1 bg-[#ddd7ce]" />
              <div className="h-px flex-1 bg-[#ddd7ce]" />
            </div>

            <form className="space-y-7" onSubmit={handleSubmit(submitHandler)} >
               <div>
                <label className=" block text-[21px] text-[#26221f]">Your Full Name</label>
                <input
                  type="text"
                  name="name"
                  {...register("name")}
                  className="w-full rounded-[16px] border border-[#e4ded5] bg-[#f9f6f1] px-6 py-5 text-[19px] text-[#6b655d] outline-none placeholder:text-[#8f887f] shadow-[0_1px_0_rgba(255,255,255,0.8),0_4px_14px_rgba(0,0,0,0.04)]"
                />
                {errors.name && <span className="text-red-500 p-2 ">{errors.name.message}</span>}
              </div>
              

              <div>
                <label className="mb-3 block text-[21px] text-[#26221f]">Email</label>
                <input
                  type="email"
                  name="email"
                  {...register("email")}
                  className="w-full rounded-[16px] border border-[#e4ded5] bg-[#f9f6f1] px-6 py-5 text-[19px] text-[#6b655d] outline-none placeholder:text-[#8f887f] shadow-[0_1px_0_rgba(255,255,255,0.8),0_4px_14px_rgba(0,0,0,0.04)]"
                />
                {errors.email && <span className="text-red-500 p-2 mb-2">{errors.email.message}</span>}

              </div>
              
              <div>
                <label className="mb-3 block text-[21px] text-[#26221f]">Password</label>
                <input
                  type="password"
                  name="password"
                  {...register("password")}
                  className="w-full rounded-[16px] border border-[#e4ded5] bg-[#f9f6f1] px-6 py-5 text-[19px] text-[#6b655d] outline-none placeholder:text-[#8f887f] shadow-[0_1px_0_rgba(255,255,255,0.8),0_4px_14px_rgba(0,0,0,0.04)]"
                />
                {errors.password && <span className="text-red-500 p-2 mb-2">{errors.password.message}</span>}
              </div>

              <div>
                <label className="mb-3 block text-[21px] text-[#26221f]">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  {...register("confirmPassword")}
                  className="w-full rounded-[16px] border border-[#e4ded5] bg-[#f9f6f1] px-6 py-5 text-[19px] text-[#6b655d] outline-none placeholder:text-[#8f887f] shadow-[0_1px_0_rgba(255,255,255,0.8),0_4px_14px_rgba(0,0,0,0.04)]"
                />
                {errors.confirmPassword && <span className="text-red-500 p-2 mb-2">{errors.confirmPassword.message}</span>}
              </div>
              

              <button  type="submit" className="flex w-full items-center justify-center gap-3 rounded-[16px] bg-[#224f3e] py-5 text-[22px] font-medium text-white shadow-[0_14px_22px_rgba(34,79,62,0.28)]">
                Register
                <span className="text-[26px] leading-none">→</span>
              </button>

              <div className="text-center text-[21px] text-[#8b857d]">
                Already have an account? <a href="/login" className="font-medium text-[#2c2c2c]">Sign in</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Register;