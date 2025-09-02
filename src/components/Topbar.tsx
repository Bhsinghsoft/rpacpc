"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import UserInfo from "./UserInfo";
import Cookies from "js-cookie";
import { usePathname } from "next/navigation";
import { routeHeadings } from "@/utils/navLabels";

export default function Topbar({
  onToggleSidebar,
}: {
  onToggleSidebar: () => void;
}) {
  const [isUserInfoOpen, setUserInfoOpen] = useState(false);
  const [userInfo, setUserInfo] = useState<any>(null);
const pathname = usePathname();
  useEffect(() => {
    const userCookie = Cookies.get("user");
    if (userCookie) {
      setUserInfo(JSON.parse(userCookie));
    }
  }, []);
const pageHeading = routeHeadings[pathname] || "Dashboard";
  return (
    <>
      <div className="dashboard-header flex items-center justify-between bg-white md:p-6 p-4 mb-6 relative z-10">
        <div
          className="toggle-icon xl:hidden absolute md:left-7 left-4"
          onClick={onToggleSidebar}
        >
          <Image
            src="/images/toggle-btn.svg"
            width={30}
            height={10}
            alt="icon"
            priority
         
          />
        </div>
        <h2 className="xl:ml-0 md:ml-15 ml-10 capitalize">{pageHeading}</h2>

        <div className="dashboard-user flex items-center justify-between gap-3">
          <div className="notification">
            <Image
              src="/images/notification-icon.svg"
              width={24}
              height={24}
              alt="icon"
              loading="lazy"
              style={{width:"auto", height:"auto", }}
             
            />
            <span />
          </div>
          <div className="relative">
            <div
              className="user-info inline-flex items-center gap-3 cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                setUserInfoOpen((prev) => !prev);
              }}
            >
              <figure>
                <Image
                  src="/images/user-img.jpg"
                  width={55}
                  height={55}
                  alt="img"
                  priority
                    
                />
              </figure>
              <div className="user-profile">
                <div className="user-name flex items-center md:gap-5 gap-2 md:mb-1 capitalize text-[#151D48]">
                  {userInfo?.first_name || ""} {userInfo?.last_name || ""}
                  <Image
                    src="/images/arrow-icon.svg"
                    width={0}
                    height={0}
                    alt="icon"
                    priority
                    style={{ width: "10px",  height: "10px",  }}
                  />
                </div>
                <span>{userInfo?.role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <UserInfo
        isOpen={isUserInfoOpen}
        onClose={() => setUserInfoOpen(false)}
      />
    </>
  );
}
