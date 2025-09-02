"use client";
import API_ENDPOINTS from "@/axios/apiEndpoints";
import { postApi } from "@/axios/apiService";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import {
  EmailVerifyFormData,
  EmailVerifyResponse,
} from "@/types/emailverifytype";
export default function ResetPassword() {
  const router = useRouter();
  const [showCode, setShowCode] = useState(false);
  const [showCodeConf, setShowCodeConf] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const email = Cookies.get("resetEmail");
    if (!email) {
      toast.error("Email not found. Please start the reset flow again.");
      return;
    }

    try {
      const response = await postApi<EmailVerifyResponse>(
        API_ENDPOINTS.RESET_PASSWORD,
        {
          email,
          otp: formData.otp,
          newPassword: formData.newPassword,
          confirmPassword: formData.confirmPassword,
        }
      );

      toast.success(response.message || "Password reset successful");
      Cookies.remove("resetEmail");
      router.push("/");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    }
  };


  const handleResendOtp = async () => {
 const email = Cookies.get("resetEmail");
  if (!email) {
    toast.error("Email not found. Please try again.");
    return;
  }

  try {
    const response = await postApi(API_ENDPOINTS.RESEND_OTP, { email }); 
    toast.success("OTP sent successfully!");
  } catch (err: any) {
    toast.error(err?.response?.data?.message || "Failed to resend OTP.");
  }
};

  const toggleCodeVisibility = () => {
    setShowCode((prev) => !prev);
  };
  const toggleCodeCofVisibility = () => {
    setShowCodeConf((prev) => !prev);
  };
  return (
    <>
      <div className="lg:flex min-h-screen">
        <div className="lg:w-1/3 flex flex-col items-center bg-white">
          <div className="pt-10 md:px-6 px-4 h-2/6 flex flex-col gap-15 items-center justify-between w-full bg-[#FCFCFC]">
            <Image
              className="w-fit"
              src="/images/logo.svg"
              width={20}
              height={20}
              alt="logo"
            />
          </div>

          {/* Form Section */}
          <div className="max-w-lg w-full bg-white p-6">
            <button
              onClick={() => router.push("/login")}
              className="text-sm text-gray-500 mb-4 flex items-center gap-1 hover:text-gray-700 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to login</span>
            </button>
            <h2 className="text-2xl font-semibold mb-2">Verify code</h2>
            <p className="text-gray-600 mb-6">
              An authentication code has been sent to your email.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="  p-3 outline-0 block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  placeholder=""
                />
                <label
                  htmlFor="email"
                  className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                >
                  Email
                </label>
              </div>
              <div className="relative">
                <input
                  type="text"
                  name="otp"
                  placeholder=""
                  value={formData.otp}
                  onChange={handleChange}
                  required
                 className="  p-3 outline-0 block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                />
                <label
                  htmlFor="otp"
                  className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                >
                  OTP
                </label>
              </div>

              <div className="relative">
                <input
                  type={showCode ? "text" : "password"}
                  name="newPassword"
                  placeholder=""
                  value={formData.newPassword}
                  onChange={handleChange}
                  required
                  className="  p-3 outline-0 block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                />
                <label
                  htmlFor="code"
                  className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                >
                   New Password
                </label>
                <span
                  className="absolute top-3.5 right-3 cursor-pointer text-gray-500"
                  onClick={toggleCodeVisibility}
                >
                  {showCode ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>

              {/* confirmPassword */}

              <div className="relative">
                <input
                  type={showCodeConf ? "text" : "password"}
                  name="confirmPassword"
                  placeholder=""
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="  p-3 outline-0 block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                />
                <label
                  htmlFor="codecof"
                  className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                >
                  Confirm Password
                </label>
                <span
                  className="absolute top-3.5 right-3 cursor-pointer text-gray-500"
                  onClick={toggleCodeCofVisibility}
                >
                  {showCodeConf ? <EyeOff size={18} /> : <Eye size={18} />}
                </span>
              </div>

              <div className="text-sm text-center">
                Didn’t receive a code?{" "}
                <button
                  type="button"
                  className="text-red-500 underline cursor-pointer"
                  onClick={handleResendOtp}
                >
                  Resend
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#A5CF4C] hover:bg-[#8ec03b] text-white font-semibold py-3 rounded cursor-pointer"
              >
                {loading ? "Verifying..." : "Verify"}
              </button>
            </form>
          </div>
        </div>

        {/* Right-side content */}
        <div
          className="lg:w-2/3 flex flex-col items-center justify-center bg-cover bg-no-repeat py-10 md:px-10 px-4"
          style={{ backgroundImage: 'url("/images/login-bg.jpg")' }}
        >
          <h1 className="md:text-[70px] text-[40px] font-semibold text-white md:text-base/20 text-base/12">
            Gear Up for the
            <span className="block font-bold text-green">Next Big Move!</span>
          </h1>
          <div className="grid md:grid-cols-2 justify-center gap-5 pt-10">
            <div className="bg-[#1979C4] rounded-lg xl:px-6 px-4 pt-8 pb-6 flex items-center gap-5">
              <figure className="-mt-2">
                {" "}
                <Image
                  src="/images/base-feature-icon.png"
                  width={20}
                  height={20}
                  alt="icon"
                />{" "}
              </figure>
              <div>
                <h2 className="text-white xl:text-[30px] text-[24px] mb-3">
                  <span className="xl:text-[40px] text-[28px]">55+</span>{" "}
                  Advanced
                </h2>
                <p className="text-white">API Products Available</p>
              </div>
            </div>
            <div className="bg-[#1979C4] rounded-lg xl:px-6 px-4 pt-8 pb-6 flex items-center gap-5">
              <figure className="-mt-2">
                {" "}
                <Image
                  src="/images/million-icon.svg"
                  width={20}
                  height={20}
                  alt="icon"
                />{" "}
              </figure>
              <div>
                <h2 className="text-white  xl:text-[30px] text-[24px] mb-3">
                  <span className="xl:text-[40px] text-[28px]">12+</span>{" "}
                  Million+
                </h2>
                <p className="text-white">API Products Available</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-5 pt-5">
            <div className="bg-[#1979C4] rounded-lg xl:px-6 px-4 pt-8 pb-6 flex items-center gap-5">
              <figure className="-mt-2">
                {" "}
                <Image
                  src="/images/companies-icon.svg"
                  width={20}
                  height={20}
                  alt="icon"
                />{" "}
              </figure>
              <div>
                <h2 className="text-white  xl:text-[30px] text-[24px] mb-3">
                  <span className="xl:text-[40px] text-[28px]">100+</span>{" "}
                  Companies
                </h2>
                <p className="text-white">API Products Available</p>
              </div>
            </div>
          </div>
          <h3 className="bg-[#A5CF4C4D] md:text-[38px] text-[32px] text-white p-4 rounded-md max-w-2xl text-center md:text-base/12 text-base/10 mt-15">
            Streamlining Onboarding with Secure and Fraud-Resistant Verification
            Solutions
          </h3>
          <div className="flex flex-col gap-3 justify-center text-center pt-14">
            <h6 className="text-[18px] text-[#FFFFFF80]">Get the App</h6>
            <div className="flex gap-3">
              <a href="#">
                {" "}
                <Image
                  src="/images/google-play.svg"
                  width={120}
                  height={40}
                  alt="img"
                />
              </a>
              <a href="#">
                {" "}
                <Image
                  src="/images/app-store.svg"
                  width={120}
                  height={40}
                  alt="img"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
