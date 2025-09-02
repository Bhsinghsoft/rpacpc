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
import Image from "next/image";
import { getApi, postApi } from "@/axios/apiService";
import API_ENDPOINTS from "@/axios/apiEndpoints";
import { toast } from "react-toastify";
import ApiResponseViewer from "@/components/ApiResponseViewer";

interface Category {
  id: number; // ✅ Added this
  name: string;
  status: string;
  key: string;
  icon: React.ReactNode;
}

interface SubCategory {
  id: number;
  api_type: string;
  service_name: string;
  input_type: string;
  status: string;
}

interface TableRow {
  field: string;
  details: string;
}

interface SandboxApiResponse {
  data: Record<string, string | number>;
}

export default function Sandbox() {
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isSubCategoryDropdownOpen, setIsSubCategoryDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategory[]>([]);
  const [selectedSubCategory, setSelectedSubCategory] = useState<SubCategory | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [tableData, setTableData] = useState<TableRow[]>([]);
  const [rawResponse, setRawResponse] = useState<Record<string, any> | null>(null);

  const categoryMap: Record<string, { name: string; icon: React.ReactNode }> = {
    identity_verification: { name: "Identity Verification", icon: <IdCardIcon className="w-5 h-5" /> },
    business_verification: { name: "Business Verification", icon: <BackpackIcon className="w-5 h-5" /> },
    tax_compliance: { name: "Tax Compliance", icon: <FileTextIcon className="w-5 h-5" /> },
    finance_verification: { name: "Finance Verification", icon: <FileTextIcon className="w-5 h-5" /> },
    azlogics_pvt_ltd_api: { name: "Azlogics PVT LTD API", icon: <GearIcon className="w-5 h-5" /> },
    vehicle_verification: { name: "Vehicle Verification", icon: <FileTextIcon className="w-5 h-5" /> },
    litigation_management: { name: "Litigation Management", icon: <FileTextIcon className="w-5 h-5" /> },
    employment_verification: { name: "Employment Verification", icon: <PersonIcon className="w-5 h-5" /> },
    utility_verification: { name: "Utility Verification", icon: <HomeIcon className="w-5 h-5" /> },
  };

  const toggleCategoryDropdown = () => setIsCategoryDropdownOpen(!isCategoryDropdownOpen);
  const toggleSubCategoryDropdown = () => setIsSubCategoryDropdownOpen(!isSubCategoryDropdownOpen);

  const selectCategory = (category: Category) => {
    setSelectedCategory(category);
    setIsCategoryDropdownOpen(false);
    setSelectedSubCategory(null);
    setSubCategories([]);
  };

  const selectSubCategory = (subCategory: SubCategory) => {
    setSelectedSubCategory(subCategory);
    setIsSubCategoryDropdownOpen(false);
    setInputValue("");
  };

  // ✅ Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getApi<{ success: boolean; categories: Category[] }>(API_ENDPOINTS.SANDBOX_CATEGORY);
        const activeCategories = response.categories?.filter(cat => cat.status === "active") || [];

        const categoriesWithIcons = activeCategories.map(cat => ({
          ...cat,
          icon: categoryMap[cat.name]?.icon || <FileTextIcon className="w-5 h-5" />,
          key: cat.name,
        }));

        setCategories(categoriesWithIcons);
        if (categoriesWithIcons.length > 0) {
          setSelectedCategory(categoriesWithIcons[0]);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
        toast.error("Failed to fetch categories");
      }
    };
    fetchCategories();
  }, []);

  // ✅ Fetch subcategories when category changes
 useEffect(() => {
  const fetchSubCategories = async () => {
    if (!selectedCategory?.id) return;

  try {
  const response = await getApi<{ services: SubCategory[] }>(
    API_ENDPOINTS.SANDBOX_SUBCATEGORY(String(selectedCategory.id))
  );

  console.log("Full subcategory response:", response); // 👈 Add this

  const activeServices = response.services?.filter(s => s.status === "active") || [];
  console.log("Subcategories fetched:", activeServices);

  setSubCategories(activeServices);
  setSelectedSubCategory(activeServices[0] || null);
} catch (error: any) {
  toast.error(error?.response?.data?.message || "Failed to fetch subcategories");
}

  };

  fetchSubCategories();
}, [selectedCategory]);



  // ✅ Handle Search
  const handleSearch = async () => {
    if (!selectedCategory?.id || !inputValue || !selectedSubCategory?.api_type) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const response = await postApi<SandboxApiResponse>(API_ENDPOINTS.SANDBOX_SEARCH, {
        api_type: selectedSubCategory.api_type,
        input: inputValue,
      });

      const rawData = response.data;

      if (typeof rawData === "object" && rawData !== null) {
        const formattedData: TableRow[] = Object.entries(rawData).map(([field, details]) => ({
          field,
          details: String(details),
        }));

        setTableData(formattedData);
        console.log("tabledata:::", formattedData )
        
        setRawResponse(rawData);
        console.log("rowdata:::", rawData )
      } else {
        setTableData([]);
        setRawResponse(null);
      }
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to fetch data");
      setRawResponse(null);
    }
  };

  // Input placeholder text
  const getPlaceholderText = () => {
    if (!selectedSubCategory) return "Select a service first";

    const inputType = selectedSubCategory.input_type.toLowerCase();
    switch (inputType) {
      case "pan":
        return "Enter PAN Number (e.g., ABCDE1234F)";
      case "aadhaar":
        return "Enter Aadhaar Number (e.g., 123456789012)";
      case "gst":
        return "Enter GST Number";
      case "mobile":
        return "Enter Mobile Number";
      case "account":
        return "Enter Account Number";
      default:
        return `Enter ${selectedSubCategory.service_name} details`;
    }
  };

  return (
    <div className="dashboard-right-bar">
      <div className="tab-content">
        <div className="dashboard-body md:pr-6 pr-4 gap-5 pb-10 xl:pl-0 md:pl-6 pl-4">
          {/* Category Selection */}
          <div className="pb-5 flex flex-wrap items-center gap-5">
            <h4 className="md:text-[22px] text-[18px] font-semibold text-black">Select Category</h4>

            {/* Category Dropdown */}
            <div className="relative">
              <div
                className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-3 cursor-pointer hover:bg-gray-50 min-w-[250px] transition-colors"
                onClick={toggleCategoryDropdown}
              >
                <div className="flex items-center gap-2">
                  {selectedCategory?.icon}
                  <span>{selectedCategory?.name}</span>
                </div>
                <ChevronDownIcon
                  className={`w-5 h-5 ml-auto transition-transform ${
                    isCategoryDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </div>
              {isCategoryDropdownOpen && (
                <div className="absolute z-20 bg-white shadow-lg rounded-lg mt-1 w-full max-h-60 overflow-auto border border-gray-200">
                  {categories.map(category => (
                    <div
                      key={category.key}
                      className={`flex items-center gap-3 p-3 hover:bg-gray-100 cursor-pointer transition-colors ${
                        selectedCategory?.name === category.name ? "bg-blue-50 text-blue-600" : ""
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

            {/* Subcategory Dropdown */}
            {subCategories.length > 0 && (
              <div className="relative">
                <div
                  className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg px-4 py-3 cursor-pointer hover:bg-gray-50 min-w-[250px] transition-colors"
                  onClick={toggleSubCategoryDropdown}
                >
                  <div className="flex items-center gap-2">
                    <FileTextIcon className="w-5 h-5" />
                    <span>{selectedSubCategory?.service_name || "Select Service"}</span>
                  </div>
                  <ChevronDownIcon
                    className={`w-5 h-5 ml-auto transition-transform ${
                      isSubCategoryDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
                {isSubCategoryDropdownOpen && (
                  <div className="absolute z-20 bg-white shadow-lg rounded-lg mt-1 w-full max-h-60 overflow-auto border border-gray-200">
                    {subCategories.map(subCategory => (
                      <div
                        key={subCategory.id}
                        className={`flex items-center gap-3 p-3 hover:bg-gray-100 cursor-pointer transition-colors ${
                          selectedSubCategory?.id === subCategory.id ? "bg-blue-50 text-blue-600" : ""
                        }`}
                        onClick={() => selectSubCategory(subCategory)}
                      >
                        <span>{subCategory.service_name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Search Form */}
          <div className="bg-white p-7 rounded-xl flex flex-col gap-5">
            <h4 className="md:text-[22px] text-[18px] font-semibold text-[#464E5F]">
              {selectedSubCategory?.service_name || "Select a service"}
            </h4>
            <form className="relative rounded-md overflow-hidden">
              <Image
                className="absolute left-4 top-4"
                src="/images/search-icon.svg"
                alt="search"
                width={20}
                height={20}
              />
              <input
                type="text"
                className="form-control text-[12px] text-[#B5B7C0] bg-[#F9FBFF] border-0 w-full rounded-lg py-4 pl-12 md:pr-36 pr-24 outline-0"
                placeholder={getPlaceholderText()}
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
              />
              <button
                type="button"
                className="absolute right-0 top-0 text-[18px] font-semibold text-white bg-red py-4 md:px-10 px-4 cursor-pointer" style={{position:"absolute"}}
                onClick={handleSearch}
              >
                Search
              </button>
            </form>
            <div className="flex gap-2">
              <input id="access" className="w-5 h-5" type="checkbox" />
              <label htmlFor="access" className="text-[#737791]">
                Consent for data access
              </label>
            </div>
          </div>

          {/* Response Viewer */}
          {rawResponse && <ApiResponseViewer data={rawResponse} />}
        </div>
      </div>
    </div>
  );
}
