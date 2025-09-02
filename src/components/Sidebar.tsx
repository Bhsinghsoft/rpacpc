"use client"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Sidebar({ onClose }: { onClose: () => void }) {
  const pathname = usePathname()

  const navigationItems = [
    {
      href: "/",
      label: "Dashboard",
      icon: "/images/tabs-icon01.svg",
    },
    {
      href: "/allapiservice",
      label: "API Service",
      icon: "/images/tabs-icon02.svg",
    },
    {
      href: "/sandbox",
      label: "Sandbox",
      icon: "/images/tabs-icon03.svg",
    },
    {
      href: "/reports",
      label: "Reports",
      icon: "/images/tabs-icon04.svg",
    },
    {
      href: "/batch-management",
      label: "Batch Management",
      icon: "/images/tabs-icon05.svg",
    },
    {
      href: "/api-documents",
      label: "API Documents",
      icon: "/images/tabs-icon06.svg",
    },
  ]

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
   <div className=" w-full h-full">
  <div className="dashboard-left-inner flex flex-col justify-between bg-white 2xl:p-10 p-5 relative h-full overflow-y-auto">
    {/* Close Button */}
    <div className="close-btn xl:hidden inline-block fixed left-[240px] top-5 z-10" onClick={onClose}>
      <Image src="/images/close-btn.svg"  alt="close button" width={0} height={0} style={{ width: "24px", height: "24px" }} />
    </div>

    {/* Logo */}
    <Link className="site-logo" href="/">
      <Image src="/images/logo.svg" priority  alt="logo" width={150} height={40} style={{ width: "auto",  height: "auto",  }} />
    </Link>

    {/* Navigation Menu */}
    <ul className="tabs-wrap md:pt-10 pt-5">
      {navigationItems.map((item, index) => (
        <li key={index}>
          <Link
            href={item.href}
            className={`tab-item flex items-center gap-3 p-3 rounded-lg transition-all ${
              isActive(item.href)
                ? "!bg-[#1974BB] !text-white border-l-4 border-[#f37052]"
                : "text-[#6D6D6D] hover:bg-gray-100"
            }`}
          >
            <figure className={`transition-all  ${isActive(item.href) ? "scale-110" : ""}`}>
              <Image
                src={item.icon}
                alt={`${item.label} icon`}
                width={0}
                height={0}
               loading="lazy"
                style={{ width: "24px", height: "24px" }}
                className={isActive(item.href) ? "invert brightness-0" : ""}
              />
            </figure>
            <span className={`font-medium  ${isActive(item.href) ? "font-semibold !text-white" : ""}`}>
              {item.label}
            </span>
            {isActive(item.href) && (
              <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
            )}
          </Link>
        </li>
      ))}
    </ul>

    {/* Bottom Box */}
    <div
      className="2xl:p-6 p-3 text-center bg-no-repeat bg-cover overflow-hidden rounded-xl"
      style={{ backgroundImage: 'url("/images/batch-bg.jpg")' }}
    >
      <Image className="mx-auto mb-3" src="/images/batch-icon.svg" alt="batch icon" width={48} height={48} />
      <h5 className="text-2xl text-white mb-3">Batch History</h5>
      <p className="text-white text-[14px]">Get access to all <br /> features on tetumbas</p>
      <a href="#" className="block text-[#FDC355] font-bold md:py-4 px-8 py-3 rounded-lg bgWhite mt-8 cursor-pointer">
        Launching Soon...
      </a>
    </div>
  </div>
</div>
  );
}



