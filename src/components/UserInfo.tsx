"use client";


import Image from "next/image";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import Switch from '@mui/material/Switch';
import { useEffect, useState } from "react";

export default function UserInfo({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
 const label = { inputProps: { 'aria-label': 'Switch demo' } };
const [userInfo, setUserInfo] = useState<any>(null);

  useEffect(() => {
    const userCookie = Cookies.get("user");
    if (userCookie) {
      setUserInfo(JSON.parse(userCookie));
      console.log("userinfo:::",userCookie)
    }
  }, []);

  const handleLogout = () => {
    Cookies.remove("token");
    Cookies.remove("user");
    Cookies.remove("userEmail");
    Cookies.remove("resetEmail");
    router.push("/login");
  };

 

  return (
    <div
        className={clsx(
          "fixed md:top-[110px] top-[80px] -right-2 md:w-[400px] w-[300px] max-h-[90vh]  bg-white shadow-lg rounded-xl z-50 transform transition-transform duration-300 UserInfo-wrap",
          isOpen ? "-translate-x-10" : "translate-x-full"
        )}
      >
        <div className="p-5 ">
          <div className="flex items-center justify-between border-b border-[#eee] pb-4 mb-4">
            <div className="flex items-center gap-3">
              <figure className="rounded-md">
   <Image src="/images/user-img.jpg" className="rounded-md" alt="img" width={48} height={48}  priority
             />
              </figure>
           
              <div>
                <div className="font-medium text-[#151D48]">{userInfo?.first_name || ""} {userInfo?.last_name || ""}</div>
                <div className="text-sm text-gray-500">{userInfo?.email || ""}</div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
            >
              ✕
            </button>
          </div>

          <div className="text-center -mt-8">
            <span className="bg-[#A5CF4C] px-2 py-1 text-white text-[14px] font-normal rounded-lg inline-flex items-center gap-3">
              Client ID : {userInfo?.client_id || "" } 
              <Image
                src="/images/copy-icon.svg"
                width={0}
                height={0}
                alt="icon"
                 priority
            style={{ width: "16px",  height: "16px",  }}
              />
            </span>
          </div>

          <div className="space-y-2">
            {[
              { icon: "account-icon", label: "Account" },
              { icon: "key-icon", label: "API Access Key" },
              { icon: "company-icon", label: "Company Profile" },
              { icon: "user-icon", label: "Sub User" },
              { icon: "help-icon", label: "Help Center" },
            ].map((item) => (
              <a
                key={item.label}
                href="#"
                className="flex items-center gap-3 py-2 px-4 text-[#737791] hover:bg-gray-100 rounded"
              >
                <Image
                  src={`/images/${item.icon}.svg`}
                  width={0}
                  height={0}
                  alt="icon"
                   priority
            style={{ width: "20px",  height: "20px",  }}
                />
                {item.label}
              </a>
            ))}

            <div className="flex items-center justify-between bg-gray-50 py-2 px-4 rounded">
              <span className="text-[#737791]">Notification</span>
              {/* <label htmlFor="toggleB" className="flex items-center cursor-pointer">
                <div className="relative">
                  <input type="checkbox" id="toggleB" className="sr-only" />
                  <div className="block bg-[#006ABD] w-8 h-5 rounded-full" />
                  <div className="dot absolute left-0.5 top-0.5 bg-white w-4 h-4 rounded-full transition" />
                </div>
              </label> */}
              <Switch {...label} defaultChecked />
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center w-full gap-3 py-2 px-4 text-[#737791] hover:bg-gray-100 rounded cursor-pointer"
            >
              <Image
                src="/images/sign-icon.svg"
                width={0}
                height={0}
                alt="icon"
                 priority
            style={{ width: "20px",  height: "20px",  }}
              />
              Sign Out
            </button>
          </div>
        </div>
      </div>
  );
}
