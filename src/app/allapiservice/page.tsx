"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronDownIcon,
  IdCardIcon,
  BackpackIcon,
  FileTextIcon,
  GearIcon,
  PersonIcon,
  HomeIcon,
} from "@radix-ui/react-icons";
import ApiCard from "@/components/ApiCard";
import SubscribeModal from "@/components/SubscribeModal";
import { toast } from "react-toastify";
import { getApi } from "@/axios/apiService";
import API_ENDPOINTS from "@/axios/apiEndpoints";
import Cookies from "js-cookie";
interface ServiceItem {
  _id: string;
  id: number;
  api_type: string;
  service_name: string;
  description: string;
  pricing: string;
  input_type: string;
  input_validation: string;
  category: string;
  is_subscribed: boolean;
  status: string;
}

interface CategoryItem {
  _id: string;
  name: string;
  display_name: string;
}

interface CategoryResponse {
  success: boolean;
  data: CategoryItem[];
}

interface ServicesResponse {
  success: boolean
  data: ServiceItem[]
}

interface SubscriptionsResponse {
  success: boolean
  data: string[]
}

const categoryIconMap: Record<string, React.ReactNode> = {
  identity_verification: <IdCardIcon className="w-5 h-5" />,
  business_verification: <BackpackIcon className="w-5 h-5" />,
  tax_compliance: <FileTextIcon className="w-5 h-5" />,
  finance_verification: <FileTextIcon className="w-5 h-5" />,
  azlogics_pvt_ltd_api: <GearIcon className="w-5 h-5" />,
  vehicle_verification: <FileTextIcon className="w-5 h-5" />,
  litigation_management: <FileTextIcon className="w-5 h-5" />,
  employment_verification: <PersonIcon className="w-5 h-5" />,
  utility_verification: <HomeIcon className="w-5 h-5" />,
};

export default function AllApiService() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedApi, setSelectedApi] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const [subscribedServices, setSubscribedServices] = useState<string[]>([]);
  const [categories, setCategories] = useState<
    { key: string; name: string; backendName: string; icon: React.ReactNode }[]
  >([]);

  const [selectedCategory, setSelectedCategory] = useState<{
    name: string;
    backendName: string;
    icon: React.ReactNode;
  }>({
    name: "Identity Verification",
    backendName: "identity_verification",
    icon: <IdCardIcon className="w-5 h-5" />,
  });

  const [services, setServices] = useState<ServiceItem[]>([]);
  const [selectedApiService, setSelectedApiService] = useState<ServiceItem | null>(null);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const selectCategory = (category: {
    name: string;
    backendName: string;
    icon: React.ReactNode;
  }) => {
    if (selectedCategory.backendName === category.backendName) return;
    setSelectedCategory(category);
    setIsDropdownOpen(false);
  };

  const handleSubscribeClick = (service: ServiceItem) => {
    setSelectedApiService(service);
    setIsModalOpen(true);
  };

const handleConfirmSubscription = () => {
  if (!selectedApiService) return;

setServices(prevServices =>
  prevServices.map(service =>
    service._id === selectedApiService._id
      ? { ...service, status: "subscribed" }
      : service
  )
);
setSubscribedServices(prev => [...prev, selectedApiService._id]);

  setIsModalOpen(false);
};
useEffect(()=>{
  fetchCategories();
},[])


 const fetchCategories = async () => {
  try {
    const response = await getApi<CategoryResponse | CategoryItem[]>(API_ENDPOINTS.API_SERVICE_DROPDOWN);
    let apiCategories: CategoryItem[] = [];

if (Array.isArray(response)) {
  
  apiCategories = response;
} else if ('success' in response && response.success) {
  
  apiCategories = response.data;
} else {
  apiCategories = [];
}

    const mapped = apiCategories.map((cat) => ({
      key: cat._id,
      name: cat.display_name,
      backendName: cat.name,
      icon: categoryIconMap[cat.name] || <FileTextIcon className="w-5 h-5" />,
    }));

    setCategories(mapped);

    if (mapped.length > 0) {
      setSelectedCategory(mapped[0]);
    }
  } catch (error: any) {
    toast.error(error?.response?.data?.message || "Failed to fetch categories");
  }
};


 useEffect(() => {
  const fetchUserSubscriptions = async () => {
    const user = JSON.parse(Cookies.get("user") || "{}");
    if (!user?._id) return;

    try {
   const response = await getApi<string[] | { success: boolean; data: string[] }>(API_ENDPOINTS.API_SERVICE_USER(user._id));
let subscriptions: string[] = [];

if (Array.isArray(response)) {
  subscriptions = response;
} else if ('success' in response && response.success) {
  subscriptions = response.data;
}

setSubscribedServices(subscriptions);
    } catch (error) {
      console.error("Failed to fetch subscriptions", error);
    }
  };

  fetchUserSubscriptions();
}, []);




const fetchServices = async () => {
  try {
    setLoading(true);

    // Step 1: Get API services
    const apiRes = await getApi<{ success: boolean; data: ServiceItem[] }>(
      API_ENDPOINTS.API_SERVICE_DATA(selectedCategory.backendName)
    );

    const serviceList: ServiceItem[] =
      apiRes && "success" in apiRes && apiRes.success ? apiRes.data : [];

    // Step 2: Get subscriptions
    const user = JSON.parse(Cookies.get("user") || "{}");

    const subsRes = await getApi<string[] | { data: string[] }>(
      API_ENDPOINTS.API_SERVICE_USER(user._id)
    );

    // ✅ Safely extract just the array
    const userSubscribed: string[] = Array.isArray(subsRes)
      ? subsRes
      : "data" in subsRes && Array.isArray(subsRes.data)
      ? subsRes.data
      : [];

    // Step 3: Map status
    const updatedServices = serviceList.map((service: ServiceItem) => ({
      ...service,
      status: userSubscribed.includes(service._id) ? "subscribed" : service.status,
    }));

    // Step 4: Set states
    setServices(updatedServices);
    setSubscribedServices(userSubscribed);

  } catch (error: any) {
    toast.error(error?.response?.data?.message || "Failed to fetch services");
  } finally {
    setLoading(false);
  }
};









  useEffect(() => {
    if (selectedCategory?.backendName) {
      fetchServices();
    }
  }, [selectedCategory]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".cat-select-wrapper")) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);


 



  return (
    <>
      <div className="dashboard-right-bar">
        <div className="tab-content">
          <div className="dashboard-body md:pr-6 pr-4 gap-5 pb-10 xl:pl-0 md:pl-6 pl-4">
            <div className="pb-5 flex flex-wrap items-center gap-5">
              <h4 className="md:text-[22px] text-[18px] font-semibold text-black">
                Select Category
              </h4>
              <div className="cat-select-wrapper relative">
                <div
                  className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-3 cursor-pointer hover:bg-gray-50 min-w-[250px]"
                  onClick={toggleDropdown}
                >
                  <div className="flex items-center gap-2">
                    {selectedCategory.icon}
                    <span>{selectedCategory.name}</span>
                  </div>
                  <ChevronDownIcon
                    className={`w-5 h-5 ml-auto transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                  />
                </div>
                {isDropdownOpen && (
                  <div className="absolute z-20 bg-white shadow-lg rounded-lg mt-1 w-full max-h-60 overflow-auto border border-gray-200">
                    {categories.map((category) => (
                      <div
                        key={category.key}
                        className={`flex items-center gap-3 p-3 hover:bg-gray-100 cursor-pointer transition-colors ${
                          selectedCategory.backendName === category.backendName
                            ? "bg-blue-50 text-blue-600"
                            : ""
                        }`}
                        onClick={() => selectCategory(category)}
                      >
                        {category.icon}
                        <span>{category.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
              {loading ? (
                <p>Loading...</p>
              ) : services.length === 0 ? (
                <p className="text-gray-600">No APIs available in this category.</p>
              ) : (
                services.map((card) => (
                  <ApiCard
                    key={card._id}
                    title={card.service_name}
                    description={card.description}
                    credit={card.pricing}
                  isSubscribed={card.status === "subscribed"}
                    onSubscribe={() => handleSubscribeClick(card)}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <SubscribeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmSubscription}
        api_service_id={selectedApiService?._id}
        onSuccess={fetchServices}
      />
    </>
  );
}
