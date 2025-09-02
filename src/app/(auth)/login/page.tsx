"use client";
import API_ENDPOINTS from "@/axios/apiEndpoints";
import { postApi } from "@/axios/apiService";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import { LoginResponse } from "@/types/logintype";
import { AxiosError } from "axios";
import Link from "next/link";
import icon from '@/public/images/base-feature-icon.png';
// import ForgotPasswordModdal from "@/components/ForgotPasswordModdal";
export default function Login() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"Admin" | "Subuser">("Admin");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  // const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await postApi <LoginResponse>(API_ENDPOINTS.LOGIN, {
        email: formData.email,
        password: formData.password,
      });

      const { token, message } = response

      if (token) {
        
        Cookies.set("token", token, { path: "/" });
        Cookies.set("userEmail", formData.email, { path: "/" });
        toast.success(message || "Login successful");
        router.push("/dashboard"); 
      } else {
        
        Cookies.set("userEmail", formData.email, { path: "/" }); 
        toast.success(message || "Verification code sent");
        router.push("/emailverify"); 
      }
    } catch (error: unknown) {
      const err = error as AxiosError<{message:string}>
      toast.error(err?.response?.data?.message || "Login failed");
    }
  };

  const handleRegisterRedirect = () => {
    router.push("/register");
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prew) => !prew);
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

            {/* Custom Tab Buttons */}
            <div className="flex gap-1 login-form">
              <button
                onClick={() => setActiveTab("Admin")}
                className={`font-bold text-[18px] rounded-t-lg px-6 xl:px-12 py-4 transition cursor-pointer  ${
                  activeTab === "Admin"
                    ? "bg-[#006ABD] text-white"
                    : "bg-[#f5f5f5] text-black"
                }`}
              >
                Admin
              </button>
              <button
                onClick={() => setActiveTab("Subuser")}
                className={`text-[18px] font-bold cursor-pointer rounded-t-lg px-6 xl:px-12 py-4 transition ${
                  activeTab === "Subuser"
                    ? "bg-[#006ABD] text-white"
                    : "bg-[#f5f5f5] text-black"
                }`}
              >
                Sub User
              </button>
            </div>
          </div>

          {/* Form Section */}
          <div className="w-full 2xl:px-20 xl:px-10 md:px-6 px-4 py-8 border-t border-solid border-[#00000033]">
            <div className="pb-5">
              <h2 className="mb-5 text-black">Login</h2>
              <p>Login to access your travelwise account as ? <span className="text-[#006ABD] font-bold">{activeTab}</span> </p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="relative">
                <input
                  id="email"
                  className="  p-3  outline-0 block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  placeholder=""
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                <label
                  htmlFor="email"
                  className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                >
                  Email
                </label>
              </div>

              <div className="relative mt-5">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="  p-3 outline-0 block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border-1 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  placeholder=""
                />
                <label
                  htmlFor="password"
                  className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                >
                  Password
                </label>
                <span
                  className="absolute right-3 top-3 text-color cursor-pointer"
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? <EyeOff width={18} /> : <Eye width={18} />}
                </span>
              </div>

              <div className="flex justify-between pt-5 pb-8">
                <div className="flex gap-2">
                  <input id="remember" className="w-5 h-5" type="checkbox" />
                  <label htmlFor="remember">Remember me</label>
                </div>

                 <Link href="/forgotpassword" type="button" className="text-red" >
                  Forgot Password
                </Link>
              
              </div>
              <input
                type="submit"
                value="Login"
                className="bg-blue text-white rounded-md p-4 cursor-pointer w-full"
              />
              <div className="flex justify-center xl:gap-10 gap-5 items-center md:pt-20 pt-10">
                <p>Don’t have an account?</p>
                <button
                  type="button"
                  className="bg-red text-white rounded-md px-6 py-4 cursor-pointer"
                  onClick={handleRegisterRedirect}
                >
                  Register
                </button>
              </div>
            </form>
            <div className="flex justify-center md:pt-15 pt-10">
              <Image
                src="/images/lock-img.jpg"
                width={120}
                height={120}
                alt="img"
                
                 
              />
            </div>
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
                
                <Image
                  src="/images/base-feature-icon.jpg"
                  width={20}
                  height={20}
                  alt="icon"
                  style={{ width: "20px", height: "20px" }}
                  unoptimized
                />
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
                   style={{ width: "40px", height: "auto" }}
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
              <Link href="#">
                {" "}
                <Image
                  src="/images/google-play.svg"
                  width={120}
                  height={40}
                  alt="img"
                     style={{ width: "120px", height: "auto" }}
                />
              </Link>
              <Link href="#">
                {" "}
                <Image
                  src="/images/app-store.svg"
                  width={120}
                  height={40}
                  alt="img"
                     style={{ width: "120px", height: "auto" }}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* <ForgotPasswordModdal
      isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        /> */}
    </>
  );
}
