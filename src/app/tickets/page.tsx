import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Tickets() {
  return (
    <>
      <div className="dashboard-right-bar">
        <div className="tab-content">
          <div
            className="dashboard-body md:pr-6 pt-5 gap-5 pb-10 md:px-6 px-4 bg-white
            rounded-xl lg:mr-6 mr-4 md:ml-6 ml-4 xl:ml-0"
          >
            <div className="flex lg:flex-nowrap flex-wrap gap-5 items-end justify-between pb-8">
              <div className="lg:w-2/5 w-full">
                <form className="relative rounded-md overflow-hidden w-full md:w-auto">
                  <Image
                    className="absolute left-4 top-4"
                    src="/images/search-icon.svg"
                    alt="search"
                    width={20}
                    height={20}
                  />
                  <input
                    type="text"
                    name="mail"
                    className=" form-control text-[12px] text-[#B5B7C0] bg-[#F9FBFF] border-0 md:w-96 w-full rounded-lg py-4 pl-12 pr-4 outline-0"
                    placeholder="Search"
                  />
                </form>
              </div>
              <div className="grid md:grid-cols-3 gap-5 lg:w-1/2 w-full">
                <div>
                  <select className="w-full border border-solid border-[#eee] px-4 py-2.5 outline-0 text-[16px] text-[#84818A] rounded-lg">
                    <option value="Select Priority">Select Priority</option>
                    <option value="Select Priority">New Tickets</option>
                    <option value="Select Priority">On-Going Tickets</option>
                    <option value="Select Priority">Resolved Tickets</option>
                  </select>
                </div>
                <div>
                  <select className="w-full border border-solid border-[#eee] px-4 py-2.5 outline-0 text-[16px] text-[#84818A] rounded-lg">
                    <option value="This Week">This Week</option>
                    <option value="This Week">This Week</option>
                    <option value="This Week">This Week</option>
                  </select>
                </div>
                <div>
                  <Link
                    href="/new-ticket"
                    className="text-[16px] flex justify-center items-center gap-2 text-white p-2.5 rounded-lg bg-blue"
                    id="RaiseIssue"
                  >
                    <Image
                      src="/images/add-ticket.svg"
                      alt="icon"
                      width={20}
                      height={20}
                    />{" "}
                    New Ticket
                  </Link>
                </div>
              </div>
            </div>
            <div>
              <ul className="ticket-tabs flex gap-15 border-b border-solid border-[#eee] text-nowrap overflow-auto">
                <li>
                  {" "}
                  <Link
                    className="gap-2 text-[#84818A] hover:text-[#1974BB] text-[14px]"
                    href="#"
                  >
                    {" "}
                    <Image
                      src="/images/ticket-icon3.svg"
                      alt="icon"
                      width={20}
                      height={20}
                    />{" "}
                    All Tickets{" "}
                    <span className=" bg-blue w-5 h-5 flex items-center justify-center rounded-lg text-white text-[15px]">
                      0
                    </span>
                  </Link>
                </li>
                <li>
                  {" "}
                  <Link
                    className="gap-2 text-[#84818A] hover:text-[#1974BB] text-[14px]"
                    href="#"
                  >
                    {" "}
                    <Image
                      src="/images/ticket-icon2.svg"
                      alt="icon"
                      width={20}
                      height={20}
                    />{" "}
                    New{" "}
                    <span className=" bg-[#539AD2] w-5 h-5 flex items-center justify-center rounded-lg text-white text-[15px]">
                      0
                    </span>
                  </Link>
                </li>
                <li>
                  {" "}
                  <Link
                    className="gap-2 text-[#84818A] hover:text-[#1974BB] text-[14px]"
                    href="#"
                  >
                    {" "}
                    <Image
                      src="/images/ticket-icon4.svg"
                      alt="icon"
                      width={20}
                      height={20}
                    />{" "}
                    On-Going{" "}
                    <span className=" bg-yellow w-5 h-5 flex items-center justify-center rounded-lg text-white text-[15px]">
                      0
                    </span>
                  </Link>
                </li>
                <li>
                  {" "}
                  <Link
                    className="gap-2 text-[#84818A] hover:text-[#1974BB] text-[14px]"
                    href="#"
                  >
                    {" "}
                    <Image
                      src="/images/ticket-icon5.svg"
                      alt="icon"
                      width={20}
                      height={20}
                    />{" "}
                    Resolved{" "}
                    <span className=" bg-green w-5 h-5 flex items-center justify-center rounded-lg text-white text-[15px]">
                      0
                    </span>
                  </Link>
                </li>
              </ul>
              <div className="border border-solid border-[#eee] p-5 mt-5">
                <div className="flex flex-wrap gap-3 items-center justify-between">
                  <h5 className="text-[#464E5F] text-[18px] font-medium flex items-center gap-4">
                    <span className="w-5 h-5 bg-yellow inline-block rounded-full" />
                    Ticket# 2023-CS123
                  </h5>
                  <span className="text-[#84818A] text-[14px] font-normal">
                    Posted at 12:45 AM
                  </span>
                </div>
                <div className=" border-b border-solid border-[#eee] pb-2 pt-5 mb-2">
                  <h6 className="text-[#464E5F] text-[16px] mb-1">
                    How to deposit money to my portal?
                  </h6>
                  <p className="text-[#84818A] text-[16px] font-normal">
                    Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#84818A] text-[14px] font-normal flex items-center gap-2">
                    <Image
                      className="rounded-full"
                      src="/images/tummy-img.jpg"
                      width={20}
                      height={20}
                      alt="gug"
                    />{" "}
                    John Snow
                  </span>
                  <Link
                    className="text-blue text-[16px] font-normal border-b border-solid border-[#1778C3]"
                    href="#"
                  >
                    Open Ticket
                  </Link>
                </div>
              </div>
              <div className="border border-solid border-[#eee] p-5 mt-5">
                <div className="flex flex-wrap gap-3 items-center justify-between">
                  <h5 className="text-[#464E5F] text-[18px] font-medium flex items-center gap-4">
                    <span className="w-5 h-5 bg-blue inline-block rounded-full" />
                    Ticket# 2023-CS123
                  </h5>
                  <span className="text-[#84818A] text-[14px] font-normal">
                    Posted at 12:45 AM
                  </span>
                </div>
                <div className=" border-b border-solid border-[#eee] pb-2 pt-5 mb-2">
                  <h6 className="text-[#464E5F] text-[16px] mb-1">
                    How to deposit money to my portal?
                  </h6>
                  <p className="text-[#84818A] text-[16px] font-normal">
                    Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#84818A] text-[14px] font-normal flex items-center gap-2">
                    <Image
                      className="rounded-full"
                      src="/images/tummy-img.jpg"
                      width={20}
                      height={20}
                      alt="gug"
                    />{" "}
                    John Snow
                  </span>
                  <Link
                    className="text-blue text-[16px] font-normal border-b border-solid border-[#1778C3]"
                    href="#"
                  >
                    Open Ticket
                  </Link>
                </div>
              </div>
              <div className="border border-solid border-[#eee] p-5 mt-5">
                <div className="flex flex-wrap gap-3 items-center justify-between">
                  <h5 className="text-[#464E5F] text-[18px] font-medium flex items-center gap-4">
                    <span className="w-5 h-5 bg-green inline-block rounded-full" />
                    Ticket# 2023-CS123
                  </h5>
                  <span className="text-[#84818A] text-[14px] font-normal">
                    Posted at 12:45 AM
                  </span>
                </div>
                <div className=" border-b border-solid border-[#eee] pb-2 pt-5 mb-2">
                  <h6 className="text-[#464E5F] text-[16px] mb-1">
                    How to deposit money to my portal?
                  </h6>
                  <p className="text-[#84818A] text-[16px] font-normal">
                    Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit.
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#84818A] text-[14px] font-normal flex items-center gap-2">
                    <Image
                      className="rounded-full"
                      src="/images/tummy-img.jpg"
                      width={20}
                      height={20}
                      alt="gug"
                    />{" "}
                    John Snow
                  </span>
                  <Link
                    className="text-blue text-[16px] font-normal border-b border-solid border-[#1778C3]"
                    href="#"
                  >
                    Open Ticket
                  </Link>
                </div>
              </div>
            </div>
            <ul className="pagination flex flex-wrap md:gap-5 gap-2 md:justify-end justify-center pt-5">
              <li>
                {" "}
                <Link
                  className="h-8 flex items-center justify-center bg-light blue-hover text-[12px] text-[#404B52] border border-solid border-[#EEEEEE] px-3 py-1 rounded-md  font-bold"
                  href="#"
                >
                  {" "}
                  <Image
                    src="/images/arrow-left.svg"
                    width={10}
                    height={10}
                    alt="gug"
                  />{" "}
                </Link>{" "}
              </li>
              <li>
                {" "}
                <Link
                  className="h-8 flex items-center justify-center bg-light text-[12px] text-[#404B52] border border-solid border-[#EEEEEE] px-3 py-1 rounded-md  font-bold blue-hover active"
                  href="#"
                >
                  1
                </Link>{" "}
              </li>
              <li>
                {" "}
                <Link
                  className="h-8 flex items-center justify-center bg-light text-[12px] text-[#404B52] border border-solid border-[#EEEEEE] px-3 py-1 rounded-md  font-bold blue-hover"
                  href="#"
                >
                  2
                </Link>{" "}
              </li>
              <li>
                {" "}
                <Link
                  className="h-8 flex items-center justify-center bg-light text-[12px] text-[#404B52] border border-solid border-[#EEEEEE] px-3 py-1 rounded-md  font-bold blue-hover"
                  href="#"
                >
                  {" "}
                  <Image
                    src="/images/arrow-right.svg"
                    width={11}
                    height={11}
                    alt="gug"
                  />{" "}
                </Link>{" "}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
