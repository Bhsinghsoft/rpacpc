"use client";
import CustomerTrendsChart from "@/components/CustomerTrendsChart";
import RaiseIssueModal from "@/components/RaiseIssueModal";
import UsageSummaryChart from "@/components/UsageSummaryChart";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getApi } from "@/axios/apiService";
import API_ENDPOINTS from "@/axios/apiEndpoints";
import dayjs from "dayjs";
export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [creditBalance, setCreditBalance] = useState<number>(0);
  const [creditTotal, setCreditTotal] = useState<number>(100);
  const [planLimit, setPlanLimit] = useState<number>(100);
  const [planName, setPlanName] = useState<string>("Demo");

  const [clientId, setClientId] = useState("");
  const [activePlan, setActivePlan] = useState<SimplifiedActivePlan | null>(
    null
  );

  interface ActivePlanResponse {
    _id: string;
    user: string;
    plan_name: string;
    plan_type: string;
    credit_date: string;
    end_date: string;
    credits: number;
    used_credits: number;
    validity_days: number;
    status: "active" | "expired";
    createdAt: string;
    updatedAt: string;
    __v: number;
  }

  interface SimplifiedActivePlan {
    plan_name: string;
    plan_type: string;
    credits: number;
    used_credits: number;
    credit_date: string;
    end_date: string;
    validity_days: number;
  }

  const [planType, setPlanType] = useState("Prepaid");
  const [remainingDays, setRemainingDays] = useState<number>(0);
  //    useEffect(() => {
  //   const userCookie = Cookies.get("user");
  //   if (userCookie) {
  //     try {
  //       const user = JSON.parse(userCookie);
  //       setCreditBalance(user.credit_balance || 0);
  //       setPlanLimit(user.plan_limit || 100);
  //         setPlanName(user.plan_name || "Demo");
  //         setValidity(user.plan_validity_days || 30);
  //         setClientId(user.client_id || "");
  //     } catch (err) {
  //       console.error("Failed to parse user cookie", err);
  //     }
  //   }
  // }, []);

  useEffect(() => {
    const fetchActivePlan = async () => {
      const userCookie = Cookies.get("user");
      const userId = userCookie ? JSON.parse(userCookie)._id : null;
      const clientIdFromCookie = userCookie
        ? JSON.parse(userCookie).client_id
        : null;

      if (!userId) return;

      try {
        const res = await getApi<ActivePlanResponse>(
          API_ENDPOINTS.GET_CURRENTLY_ACTIVE_PLAN(userId)
        );
        const plan = res as ActivePlanResponse;

        const start = dayjs(plan.credit_date);
        const end = dayjs(plan.end_date);
        const today = dayjs();

        const remaining = Math.max(end.diff(today, "day"), 0);
        const creditUsed = plan.used_credits || 0;
        setClientId(clientIdFromCookie || "");
        setPlanName(plan.plan_name);
        setPlanType(plan.plan_type);
        setPlanLimit(plan.credits);
        setCreditBalance(plan.credits - creditUsed);
        setCreditTotal(plan.credits);
        setRemainingDays(remaining);
      } catch (error: any) {
        if (error?.response?.status === 400) {
          // 🔴 No active plan found
          setPlanName("No Active Plan");
          setCreditBalance(0);
          setCreditTotal(0);
          setRemainingDays(0);
        } else {
          console.error("Failed to fetch active plan", error);
        }
      }
    };

    fetchActivePlan();
  }, []);
  return (
    <>
      <div className="dashboard-right-bar">
        <div className="tab-content">
          <div className="dashboard-body lg:flex md:pr-6 gap-5 pb-10 xl:pl-0 md:pl-6 px-4">
            <div className="2xl:w-3/4 lg:w-3/4">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="bg-[#1974BB] 2xl:p-7 p-5 rounded-xl card-box relative">
                  <div className="flex justify-between items-center relative">
                    <div>
                      <p className="text-white flex gap-4 font-semibold">
                        Credit Balance{" "}
                        <span className="flex gap-1">
                          <Image
                            src="/images/arrow-icon2.svg"
                            width={48}
                            height={48}
                            alt="icon"
                          />{" "}
                          High
                        </span>
                      </p>
                      <span className="text-4xl text-white font-black my-4 block">
                        {creditBalance}/{creditTotal}
                      </span>
                      <p className="text-white font-semibold">Achieved</p>
                    </div>
                    <div className="flex justify-end">
                      <Image
                        src="/images/plna-img.png"
                        width={48}
                        height={48}
                        alt="icon"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 pt-3 items-center relative">
                    <div className="flex 2xl:gap-15 gap-10 pt-6">
                      <div>
                        <h6 className="text-white text-[14px] font-semibold">
                          {planName}
                        </h6>
                        <span className="text-xl text-white font-black mt-2 block">
                          {planType}
                        </span>
                      </div>
                      <div>
                        <h6 className="text-white text-[14px] font-semibold">
                          Remaining Validity
                        </h6>
                        <span className="text-2xl text-white font-black mt-2 block">
                          {remainingDays}
                          <sub className="text-[10px] font-medium">Days left</sub>
                        </span>
                      </div>
                    </div>
                    <div className="inline-flex flex-col items-end">
                      <Image
                        src="/images/shape-img.svg"
                        width={48}
                        height={48}
                        alt="img"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap justify-between items-center pt-5 gap-5 relative">
                    <h5 className="text-white">{clientId}</h5>
                    <Link
                      href="/plan-details"
                      className=" inline-flex gap-2 text-white font-bold 2xl:p-4 xl:py-4 p-4 xl:px-1 rounded-lg bg-[#1FBAEF] hover:bg-sky-400"
                    >
                      View Plan Details
                      <Image
                        src="/images/arrow-icon3.svg"
                        width={16}
                        height={16}
                        alt="icon"
                      />
                    </Link>
                  </div>
                </div>
                <div className="bg-white rounded-xl overflow-hidden shadow-[0_2px_4px_0px_rgba(0,0,0,.10)]">
                  <UsageSummaryChart />
                </div>
              </div>
              <div className="mt-5 bg-white rounded-xl overflow-hidden">
                <CustomerTrendsChart />
              </div>
            </div>
            <div className="2xl:w-1/4 lg:w-1/4 lg:flex lg:flex-col items-start grid md:grid-cols-2 gap-6 pt-5 lg:pt-0">
              <div
                className="2xl:p-14.5 xl:p-10.5 p-5 text-center bg-no-repeat bg-cover overflow-hidden rounded-xl w-full"
                style={{ backgroundImage: 'url("/images/upload-bg.jpg")' }}
              >
                <figure className="flex justify-center mb-3">
                  <Image
                    src="/images/upload-logo.svg"
                    width={48}
                    height={48}
                    alt="img"
                  />
                </figure>
                <h5 className="text-2xl text-white mb-3">Usage Reports</h5>
                <p className="text-white text-[14px]">
                  Get access to all <br /> features on tetumbas
                </p>
                <button
                  type="button"
                  className="inline-block text-[#1974BB] font-bold py-4 px-8 rounded-lg bgWhite mt-5 cursor-pointer"
                >
                  Download
                </button>
              </div>
              <div className="flex flex-col gap-6 2xl:p-7 p-4 rounded-xl bg-white shadow-[0_4px_4px_0px_rgba(0,0,0,.04)]">
                <h6 className="text-[#464E5F] text-[18px] font-bold">
                  Help and Support
                </h6>
                <div className="2xl:p-6 p-3 rounded-xl bg-white shadow-[0_18px_40px_0px_rgba(112,144,176,.12)]">
                  <h6 className="text-[#A3AED0] text-[14px]">Support</h6>
                  <div className="flex flex-col gap-5 pt-5">
                    <a
                      className="flex items-center gap-3 text-[14px] text-[#464E5F] hover:text-blue-400"
                      href="tel:+12 345 6789 0"
                    >
                      {" "}
                      <Image
                        src="/images/phone-icon.png"
                        width={36}
                        height={36}
                        alt="icon"
                      />{" "}
                      +12 345 6789 0
                    </a>
                    <a
                      className="flex items-center gap-3 text-[14px] text-[#464E5F] hover:text-blue-400"
                      href="mailto:Support@singhsoft.com"
                    >
                      {" "}
                      <Image
                        src="/images/mail-icon.png"
                        width={36}
                        height={36}
                        alt="icon"
                      />
                      Support@singhsoft.com
                    </a>
                  </div>
                </div>
                <div className="2xl:p-6 p-3 rounded-xl bg-white shadow-[0_18px_40px_0px_rgba(112,144,176,.12)]">
                  <h6 className="text-[#A3AED0] text-[14px]">Sales</h6>
                  <div className="flex flex-col gap-5 pt-5">
                    <a
                      className="flex items-center gap-3 text-[14px] text-[#464E5F] hover:text-blue-400"
                      href="tel:+12 345 6789 0"
                    >
                      {" "}
                      <Image
                        src="/images/phone-icon.png"
                        width={36}
                        height={36}
                        alt="icon"
                      />{" "}
                      +12 345 6789 0
                    </a>
                    <a
                      className="flex items-center gap-3 text-[14px] text-[#464E5F] hover:text-blue-400"
                      href="mailto:Sales@singhsoft.com"
                    >
                      {" "}
                      <Image
                        src="/images/mail-icon.png"
                        width={36}
                        height={36}
                        alt="icon"
                      />
                      Sales@singhsoft.com
                    </a>
                  </div>
                </div>
                <div className="2xl:flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className=" inline-flex justify-between items-center gap-2 text-white font-bold p-2 rounded-lg bg-blue mt-5 cursor-pointer"
                    id="RaiseIssue"
                  >
                    Raise an Issue{" "}
                    <Image
                      src="/images/arrow-icon4.svg"
                      width={26}
                      height={26}
                      alt="icon"
                    />
                  </button>
                  <Link
                    href="/tickets"
                    className=" inline-flex justify-between items-center gap-2 text-white font-bold  p-2 rounded-lg bg-yellow mt-5"
                  >
                    View Ticket{" "}
                    <Image
                      src="/images/ticket-icon.svg"
                      width={22}
                      height={22}
                      alt="icon"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <RaiseIssueModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
