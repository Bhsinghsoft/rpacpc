"use client";

import Image from "next/image";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { postApi } from "@/axios/apiService";
import API_ENDPOINTS from "@/axios/apiEndpoints";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import { RegisterApiResponse, RegisterFormData } from "@/types/registerTypes";
import { AxiosError } from "axios";

export default function Register() {
  const router = useRouter();
  const [passwordShow, setPasswordShow] = useState(false);
  const [confpasswordShow, setConfPasswordShow] = useState(false);
  const [formData, setFormData] = useState<RegisterFormData>({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    gst_no: "",
    pan_no: "",
    password: "",
    password_confirmation: "",
    role: "user",
    privacy_policy_agreed: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.first_name) newErrors.first_name = "First name is required";
    if (!formData.last_name) newErrors.last_name = "Last name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.phone_number)
      newErrors.phone_number = "Phone number is required";
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    if (formData.password !== formData.password_confirmation) {
      newErrors.password_confirmation = "Passwords do not match";
    }
    if (!formData.privacy_policy_agreed)
      newErrors.privacy_policy_agreed = "You must agree to terms";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validateForm()) return;

  setIsSubmitting(true);

  try {
    const responseData = await postApi<RegisterApiResponse>(
      API_ENDPOINTS.REGISTER,
      formData as RegisterFormData
    );

    if (responseData?.message) {
      toast.success(responseData.message);
      router.push("/");
    } else {
      toast.error("Something went wrong!");
    }
  } catch (error: unknown) {
    const err = error as AxiosError<{ message: string }>;
    const errorMessage =
      err?.response?.data?.message || "Registration failed";
    toast.error(errorMessage);
  } finally {
    setIsSubmitting(false);
  }
};



  const handleLoginRedirect = () => {
    router.push("/login");
  };

  const togglePasswordVisibility = () => {
    setPasswordShow((prew) => !prew);
  };

  const toggleConfPasswordVisibility = () => {
    setConfPasswordShow((prew) => !prew);
  };
  return (
    <>
      <div className="lg:flex min-h-screen">
        <div className="lg:w-1/3 flex flex-col items-center bg-white">
          <div className="pt-10 md:px-6 px-4 md:pb-10 flex flex-col gap-15 items-center justify-between w-full">
            <Image
              className="w-fit"
              width={20}
              height={20}
              src="/images/logo.svg"
              alt="logo"
            />
          </div>
          <div className="w-full 2xl:px-20 xl:px-10 md:px-6 px-4 py-8">
            <div className="pb-5">
              <h2 className="mb-5">Sign up</h2>
              <p>
                Let’s get you all st up so you can access your personal account.
              </p>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative mt-5">
                  <input
                    id="firstname"
                    name="first_name"
                    type="text"
                    value={formData.first_name}
                    onChange={handleChange}
                    placeholder=" "
                    className=" text-black border border-[#838589] w-full rounded-sm p-3 outline-0 block px-2.5 pb-2.5 pt-4 text-sm  bg-transparent appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                  />
                  <label
                    htmlFor="firstname"
                    className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                  >
                    First Name
                  </label>

                  {errors.first_name && (
                    <p className="text-red-500 text-sm">{errors.first_name}</p>
                  )}
                </div>

                <div className="relative mt-5">
                  <input
                    type="text"
                    id="lastname"
                    name="last_name"
                    className=" text-black border border-[#838589] w-full rounded-sm p-3 outline-0 block px-2.5 pb-2.5 pt-4 text-sm  bg-transparent appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    value={formData.last_name}
                    onChange={handleChange}
                    placeholder=""
                  />
                  <label
                    htmlFor="lastname"
                    className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                  >
                    Last Name
                  </label>
                  {errors.last_name && (
                    <p className="text-red-500 text-sm">{errors.last_name}</p>
                  )}
                </div>

                <div className="relative mt-5">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className=" text-black border border-[#838589] w-full rounded-sm p-3 outline-0 block px-2.5 pb-2.5 pt-4 text-sm  bg-transparent appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder=""
                  />
                  <label
                    htmlFor="email"
                    className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                  >
                    Email
                  </label>
                  {errors.email && (
                    <p className="text-red-500 text-sm">{errors.email}</p>
                  )}
                </div>

                <div className="relative mt-5">
                  <input
                    type="text"
                    id="phone"
                    name="phone_number"
                    className=" text-black border border-[#838589] w-full rounded-sm p-3 outline-0 block px-2.5 pb-2.5 pt-4 text-sm  bg-transparent appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    value={formData.phone_number}
                    onChange={handleChange}
                    placeholder=""
                  />
                  <label
                    htmlFor="phone"
                    className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                  >
                    Phone
                  </label>
                  {errors.phone_number && (
                    <p className="text-red-500 text-sm">
                      {errors.phone_number}
                    </p>
                  )}
                </div>

                <div className="relative mt-5">
                  <input
                    type="text"
                    id="gst"
                    name="gst_no"
                    className=" text-black border border-[#838589] w-full rounded-sm p-3 outline-0 block px-2.5 pb-2.5 pt-4 text-sm  bg-transparent appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    value={formData.gst_no}
                    onChange={handleChange}
                    placeholder=""
                  />
                  <label
                    htmlFor="gst"
                    className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                  >
                    GST No
                  </label>
                </div>

                <div className="relative mt-5">
                  <input
                    type="text"
                    id="pan"
                    name="pan_no"
                    className=" text-black border border-[#838589] w-full rounded-sm p-3 outline-0 block px-2.5 pb-2.5 pt-4 text-sm  bg-transparent appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    value={formData.pan_no}
                    onChange={handleChange}
                    placeholder=""
                  />
                  <label
                    htmlFor="pan"
                    className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                  >
                    PAN No
                  </label>
                </div>

                <div className="relative mt-5 col-span-1">
                  <input
                    type={passwordShow ? "text" : "password"}
                    id="password"
                    name="password"
                    className=" text-black border border-[#838589] w-full rounded-sm p-3 outline-0 block px-2.5 pb-2.5 pt-4 text-sm  bg-transparent appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    value={formData.password}
                    onChange={handleChange}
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
                    {passwordShow ? <EyeOff width={18} /> : <Eye width={18} />}
                  </span>
                  {errors.password && (
                    <p className="text-red-500 text-sm">{errors.password}</p>
                  )}
                </div>

                <div className="relative mt-5 col-span-1">
                  <input
                    type={confpasswordShow ? "text" : "password"}
                    id="conpassword"
                    name="password_confirmation"
                    className=" text-black border border-[#838589] w-full rounded-sm p-3 outline-0 block px-2.5 pb-2.5 pt-4 text-sm  bg-transparent appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                    value={formData.password_confirmation}
                    onChange={handleChange}
                    placeholder=""
                  />
                  <label
                    htmlFor="conpassword"
                    className="absolute text-[14px] duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-gray-900 px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1"
                  >
                    Confirm Password
                  </label>
                  <span
                    className="absolute right-3 top-3 text-color cursor-pointer"
                    onClick={toggleConfPasswordVisibility}
                  >
                    {confpasswordShow ? (
                      <EyeOff width={18} />
                    ) : (
                      <Eye width={18} />
                    )}
                  </span>
                  {errors.password_confirmation && (
                    <p className="text-red-500 text-sm">
                      {errors.password_confirmation}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-5 pb-5">
                <input
                  id="terms"
                  type="checkbox"
                  name="privacy_policy_agreed"
                  checked={formData.privacy_policy_agreed}
                  onChange={handleChange}
                  className="w-5 h-5"
                />
                <label htmlFor="terms" className="text-sm">
                  I agree to all{" "}
                  <a className="text-red-600 underline" href="#">
                    Terms
                  </a>{" "}
                  and{" "}
                  <a className="text-red-600 underline" href="#">
                    Privacy Policies
                  </a>
                </label>
              </div>
              {errors.privacy_policy_agreed && (
                <p className="text-red-500 text-sm">
                  {errors.privacy_policy_agreed}
                </p>
              )}
              {errors.submit && (
                <p className="text-red-500 text-sm">{errors.submit}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue text-white p-3 rounded-md w-full"
              >
                {isSubmitting ? "Submitting..." : "Create account"}
              </button>

              <div className="flex justify-center gap-5 items-center pt-8">
                <p>Already have an account?</p>
                <button
                  type="button"
                  onClick={handleLoginRedirect}
                  className="bg-red text-white px-6 py-3 rounded-md cursor-pointer"
                >
                  Login
                </button>
              </div>
            </form>
            <div className="flex justify-center pt-8">
              <Image
                src="/images/lock-img.jpg"
                width={120}
                height={120}
                alt="img"
                priority
              />
            </div>
          </div>
        </div>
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
                     style={{ width: "40px", height: "auto" }}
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
                     style={{ width: "40px", height: "auto" }}
                />
              </a>
              <a href="#">
                {" "}
                <Image
                  src="/images/app-store.svg"
                  width={120}
                  height={40}
                  alt="img"
                     style={{ width: "40px", height: "auto" }}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
