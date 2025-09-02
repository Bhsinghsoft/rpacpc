"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Tabs, Tab, Box, Pagination } from "@mui/material";
import Cookies from "js-cookie";
import { getApi } from "@/axios/apiService";
import API_ENDPOINTS from "@/axios/apiEndpoints";
import dayjs from "dayjs";
import { AxiosResponse } from "axios";
interface ApiServiceItem {
  _id: string;
  api_type: string;
  category_name: string;
  service_name: string;
  category_id: number;
  pricing: number;
  status: string;
}

interface PlanHistoryItem {
  _id: string;
  plan_name: string;
  plan_type: string;
  credit_date: string;
  end_date: string;
  credits: number;
  validity_days: number;
  status: string;
}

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
  status: 'active' | 'expired';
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

export default function PlanDetails() {
  const [tabIndex, setTabIndex] = useState(0);
  const [services, setServices] = useState<ApiServiceItem[]>([]);
  const [planHistory, setPlanHistory] = useState<PlanHistoryItem[]>([]);
  const [subscribedServiceIds, setSubscribedServiceIds] = useState<string[]>(
    []
  );
  const [page, setPage] = useState(1);
  const [planPage, setPlanPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPlanPages, setTotalPlanPages] = useState(1);

  const [loading, setLoading] = useState(true);

  const [planTotalPages, setPlanTotalPages] = useState(1);
const [activePlan, setActivePlan] = useState<SimplifiedActivePlan | null>(null);
  const handleTabChange = (_: any, newValue: number) => setTabIndex(newValue);

  const [creditBalance, setCreditBalance] = useState<number>(0);
  const [creditTotal, setCreditTotal] = useState<number>(100);
  const [planLimit, setPlanLimit] = useState<number>(100);
  const [planName, setPlanName] = useState<string>("Demo");
  const [validity, setValidity] = useState<number>(30);
  const [clientId, setClientId] = useState("");
  const [planType, setPlanType] = useState("Prepaid");
  const [remainingDays, setRemainingDays] = useState<number>(0);



useEffect(() => {
  const fetchActivePlan = async () => {
    const userCookie = Cookies.get("user");
    const userId = userCookie ? JSON.parse(userCookie)._id : null;

    if (!userId) return;

    try {
      
     const res = await getApi<ActivePlanResponse>(API_ENDPOINTS.GET_CURRENTLY_ACTIVE_PLAN(userId));
   const plan = res as ActivePlanResponse;

     

    

      const start = dayjs(plan.credit_date);
      const end = dayjs(plan.end_date);
      const today = dayjs();

      const remaining = Math.max(end.diff(today, "day"), 0);
      const creditUsed = plan.used_credits || 0;

      setPlanName(plan.plan_name);
      setPlanType(plan.plan_type);
      setPlanLimit(plan.credits);
      setCreditBalance(plan.credits - creditUsed);
      setCreditTotal(plan.credits);
      setRemainingDays(remaining);
    }  catch (error: any) {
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






  const userId = Cookies.get("user")
    ? JSON.parse(Cookies.get("user")!)._id
    : null;

  interface PlanHistoryResponse {
    data: any[];
    totalPages: number;
    success: boolean;
  }

  useEffect(() => {
    if (!userId) return;
    const fetchServices = async () => {
      try {
        const res = await getApi(
          API_ENDPOINTS.getSubscribedServices(userId, page)
        );
        console.log("Page:", page, "Response:", res);
        const data = res as {
          data: ApiServiceItem[];
          pagination: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
          };
        };
        setServices(data.data);
        setTotalPages(data.pagination.totalPages);
      } catch (err) {
        console.error("Failed to load subscriptions", err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [userId, page]);

  useEffect(() => {
    const fetchPlanHistory = async () => {
      const userCookie = Cookies.get("user");
      const userId = userCookie ? JSON.parse(userCookie)._id : null;

      if (!userId) return;

      try {
        const response = (await getApi(
          `${API_ENDPOINTS.getPlanHistory(userId, planPage)}`
        )) as { success: boolean; data: PlanHistoryItem[]; totalPages: number };

        setPlanHistory(response.data);
        setPlanTotalPages(response.totalPages);
      } catch (err) {
        console.error("Failed to load plan history", err);
      }
    };

    if (tabIndex === 1) fetchPlanHistory();
  }, [tabIndex, planPage]);

  return (
    <div className="dashboard-right-bar">
      <div className="dashboard-body md:pr-6 pr-4 gap-5 pb-10 xl:pl-0 md:pl-6 pl-4">
        <div className="relative w-full rounded-2xl overflow-hidden h-[250px] ">
          {/* Background Image */}
          <Image
            src="/images/bg-blue2.png"
            fill
            alt="header"
            className="object-cover w-full h-full"
            priority
          />

          {/* Overlayed Content */}
          <div className="absolute inset-0 flex items-center  justify-between px-6 md:px-10">
            {/* Left Content */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <h3 className="text-[20px] md:text-[26px] font-light text-white">
                  Plan :{" "}
                  <strong className="font-bold">
                    {planName} 
                  </strong>
                </h3>
                <span className="bg-[#FFD84D] text-[#5041BC] font-semibold text-[12px] px-3 py-1 rounded-full">
                  Prepaid
                </span>
              </div>
              <div className="flex items-end gap-2 mb-3">
                <h3 className="text-[20px] md:text-[26px] font-light text-white">
                  Validity : {remainingDays} days
                </h3>
                <div className="flex items-center">
                  <img
                    src="/images/high-plan.png"
                    className="h-7 md:h-14"
                    alt="trend"
                  />
                </div>
              </div>

              {/* Progress Card */}
              <div className="">
                <div className="bg-white text-black px-6 min-w-[160px] py-3 rounded-xl shadow-md mt-2 inline-flex items-center gap-6">
                  {/* Bars */}
                  <div className="flex items-end gap-1">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="w-[10px] h-[28px] bg-gray-200 rounded-full relative overflow-hidden"
                      >
                        {i < 6 && (
                          <div className="absolute bottom-0 left-0 w-full h-[60%] bg-gradient-to-t from-pink-500 to-pink-300 rounded-full" />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Score Text */}
                  <span className="text-lg font-bold whitespace-nowrap">
                    {creditBalance} / {creditTotal}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-white p-7 rounded-xl">
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={tabIndex}
              onChange={handleTabChange}
              TabIndicatorProps={{ style: { display: "none" } }}
              sx={{ mb: 2 }}
            >
              <Tab
                label="Subscribed Services"
                sx={{
                  textTransform: "none",
                  fontWeight: "bold",
                  py: 1.5,
                  px: 3,
                  mr: 2,
                  borderRadius: "8px",
                  backgroundColor: tabIndex === 0 ? "#006ABD" : "transparent",
                  color: (theme) =>
                    `${tabIndex === 0 ? "#fff" : "#000"} !important`,

                  transition: "all 0.3s",
                }}
              />
              <Tab
                label="Plan History"
                sx={{
                  textTransform: "none",
                  fontWeight: "bold",
                  py: 1.5,
                  px: 3,
                  borderRadius: "8px",
                  backgroundColor: tabIndex === 1 ? "#006ABD" : "transparent",
                  color: (theme) =>
                    `${tabIndex === 1 ? "#fff" : "#000"} !important`,

                  transition: "all 0.3s",
                }}
              />
            </Tabs>
          </Box>

          {/* Subscribed Services Tab */}
          {tabIndex === 0 && (
            <>
              <div className="overflow-auto mt-6">
                {loading ? (
                  <div className="text-gray-500">Loading...</div>
                ) : services.length === 0 ? (
                  <div className="text-gray-500">
                    No subscribed services found.
                  </div>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="py-3 pr-5 text-[#B5B7C0]">
                          Service Name
                        </th>
                        <th className="py-3 pr-5 text-[#B5B7C0]">
                          Category Name
                        </th>
                        <th className="py-3 pr-5 text-[#B5B7C0]">Pricing</th>
                        <th className="py-3 pr-5 text-[#B5B7C0]">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {services.map((service) => (
                        <tr
                          key={service._id}
                          className="border-b border-gray-100"
                        >
                          <td className="py-4 pr-5 text-[#292D32]">
                            {service.service_name}
                          </td>
                          <td className="py-4 pr-5 text-[#292D32]">
                            {service.category_name}
                          </td>
                          <td className="py-4 pr-5 text-[#292D32]">
                            {service.pricing} Credits
                          </td>
                          <td className="py-4 pr-5">
                            <span
                              className={`${
                                service.status === "subscribed"
                                  ? "text-[#008767] bg-green-light border-[#00B087]"
                                  : "text-[#DF0404] bg-[#FFC5C5] border-[#DF0404]"
                              } border py-1 px-4 rounded text-sm font-medium`}
                            >
                              {service.status === "subscribed"
                                ? "Subscribed"
                                : "Not Subscribed"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
              <div className="flex justify-end mt-6">
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={(_, value) => setPage(value)}
                  color="primary"
                />
              </div>
            </>
          )}

          {/* Plan History Tab */}
          {tabIndex === 1 && (
            <div className="overflow-auto mt-6">
              {planHistory.length === 0 ? (
                <div className="text-gray-500">No plan history found.</div>
              ) : (
                <>
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="py-3 pr-5 text-[#B5B7C0]">Plan Name</th>
                        <th className="py-3 pr-5 text-[#B5B7C0]">Plan Type</th>
                        <th className="py-3 pr-5 text-[#B5B7C0]">
                          Credit Date
                        </th>
                        <th className="py-3 pr-5 text-[#B5B7C0]">End Date</th>
                        <th className="py-3 pr-5 text-[#B5B7C0]">Credits</th>
                        <th className="py-3 pr-5 text-[#B5B7C0]">Validity</th>
                        <th className="py-3 pr-5 text-[#B5B7C0]">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {planHistory.map((item) => (
                        <tr key={item._id} className="border-b border-gray-100">
                          <td className="py-4 pr-5 text-[#292D32]">
                            {item.plan_name}
                          </td>
                          <td className="py-4 pr-5 text-[#292D32]">
                            {item.plan_type}
                          </td>
                          <td className="py-4 pr-5 text-[#292D32]">
                            {item.credit_date.slice(0, 10)}
                          </td>
                          <td className="py-4 pr-5 text-[#292D32]">
                            {item.end_date.slice(0, 10)}
                          </td>
                          <td className="py-4 pr-5 text-[#292D32]">
                            {item.credits}
                          </td>
                          <td className="py-4 pr-5 text-[#292D32]">
                            {item.validity_days} days
                          </td>
                          <td className="py-4 pr-5">
                            <span
                              className={`${
                                item.status === "active"
                                  ? "text-[#008767] bg-green-light border-[#00B087]"
                                  : "text-[#DF0404] bg-[#FFC5C5] border-[#DF0404]"
                              } border py-1 px-4 rounded text-sm font-medium`}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="flex justify-end mt-6">
                    <Pagination
                      count={planTotalPages}
                      page={planPage}
                      onChange={(_, value) => setPlanPage(value)}
                      color="primary"
                    />
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
