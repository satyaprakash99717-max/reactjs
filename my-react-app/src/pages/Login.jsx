import { Home } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import useAuth from "../hook/useAuth";


const initState = {
  email: "",
  password: "",
}

const Login = () => {

  const { login } = useAuth();

  const navigate = useNavigate();

  const [formData, setFormData] = useState(initState);

  const handleInpChange = (e) => {

    const { name, value} = e.target;
    console.log(name, value);

    setFormData({ ...formData, [name]: value });
  };

  useEffect(() => {
    console.log(formData);
    
  },[formData]);

  const submitHandler = (e) => {
  e.preventDefault();

  const success = login(formData);

  if (success) {
    toast.success("Login successful");
    navigate("/");
  } else {
    toast.error("Invalid email or password");
  }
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
                WELCOME BACK
              </div>
              <h2 className="mt-4 text-[64px] leading-[0.95] font-black tracking-[-0.06em] text-[#1f1f1f]">
                Sign in to continue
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

            <button className="mt-8 flex w-full items-center justify-center gap-3 rounded-[16px] border border-[#e7e1d9] bg-[#faf7f2] py-5 text-[19px] font-medium text-[#2c2c2c] shadow-[0_1px_0_rgba(0,0,0,0.03),0_5px_18px_rgba(0,0,0,0.05)]">
              <svg width="24" height="24" viewBox="0 0 24 24" className="shrink-0">
                <path
                  fill="#4285F4"
                  d="M21.35 11.1h-9.18v2.9h5.28c-.22 1.28-.94 2.36-2.02 3.09v2.57h3.27c1.91-1.76 3.01-4.35 3.01-7.42 0-.72-.06-1.43-.18-2.14Z"
                />
                <path
                  fill="#34A853"
                  d="M12.17 22c2.7 0 4.96-.9 6.61-2.44l-3.27-2.57c-.91.61-2.08.97-3.34.97-2.56 0-4.73-1.73-5.51-4.06H3.28v2.62A9.99 9.99 0 0 0 12.17 22Z"
                />
                <path
                  fill="#FBBC05"
                  d="M6.66 13.9c-.2-.61-.32-1.25-.32-1.9s.11-1.29.32-1.9V7.48H3.28A9.99 9.99 0 0 0 2.17 12c0 1.61.38 3.13 1.11 4.52l3.38-2.62Z"
                />
                <path
                  fill="#EA4335"
                  d="M12.17 5.88c1.47 0 2.78.51 3.82 1.52l2.86-2.86C17.12 2.9 14.87 2 12.17 2A9.99 9.99 0 0 0 3.28 7.48l3.38 2.62c.78-2.33 2.95-4.22 5.51-4.22Z"
                />
              </svg>
              Continue with Google
            </button>

            <div className="my-8 flex items-center gap-4 text-[#8a847d]">
              <div className="h-px flex-1 bg-[#ddd7ce]" />
              <div className="text-[17px] tracking-[0.08em]">OR EMAIL</div>
              <div className="h-px flex-1 bg-[#ddd7ce]" />
            </div>

            <form className="space-y-7" onSubmit={submitHandler} >
              <div>
                <label className="mb-3 block text-[21px] text-[#26221f]">Email</label>
                <input
                  type="email"
                  name="email"
                  required="email is required"
                  value={formData.email}
                  onChange={handleInpChange}
                  className="w-full rounded-[16px] border border-[#e4ded5] bg-[#f9f6f1] px-6 py-5 text-[19px] text-[#6b655d] outline-none placeholder:text-[#8f887f] shadow-[0_1px_0_rgba(255,255,255,0.8),0_4px_14px_rgba(0,0,0,0.04)]"
                />
              </div>

              <div>
                <label className="mb-3 block text-[21px] text-[#26221f]">Password</label>
                <input
                  type="password"
                  name="password"
                  required="password is required"
                  value={formData.password}
                  onChange={handleInpChange}
                  className="w-full rounded-[16px] border border-[#e4ded5] bg-[#f9f6f1] px-6 py-5 text-[19px] text-[#6b655d] outline-none placeholder:text-[#8f887f] shadow-[0_1px_0_rgba(255,255,255,0.8),0_4px_14px_rgba(0,0,0,0.04)]"
                />
              </div>

              <button  type="submit" className="flex w-full items-center justify-center gap-3 rounded-[16px] bg-[#224f3e] py-5 text-[22px] font-medium text-white shadow-[0_14px_22px_rgba(34,79,62,0.28)]" >
                Sign in
                <span className="text-[26px] leading-none">→</span>
              </button>

              <div className="text-center text-[21px] text-[#8b857d]">
                New here? <a href="/register" className="font-medium text-[#2c2c2c]">Create an account</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Login;