"use client";
import React, { useState } from "react";
import Image from "next/image";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

export default function BatchManagement() {
  const [service, setService] = useState("");
  const [priority, setPriority] = useState("");

  return (
    <>
      <div className="dashboard-right-bar">
        <div className="tab-content">
          <div className="dashboard-body md:pr-6 pr-4 gap-5 pb-10 xl:pl-0 md:pl-6 pl-4">
            {/* Header */}
            <div
              className="bg-cover bg-no-repeat rounded-2xl md:px-10 md:pt-10 pb-36 px-5 pt-5"
              style={{ backgroundImage: 'url("/images/bg-blue.jpg")' }}
            >
              <h3 className="text-white md:text-[30px] text-[20px] font-extrabold md:mb-5 mb-3">
                Batch Management
              </h3>
              <p className="text-white text-[20px] font-normal">
                Upload the batch that we processed
              </p>
            </div>

            {/* Form Section */}
            <div className="bg-white py-8 px-5 rounded-xl md:mx-10 mx-5 -mt-28">
              <div className="flex lg:flex-nowrap flex-wrap gap-5 items-end">
                {/* Service Select */}
                <div className="lg:w-2/5 w-full">
                  <label className="text-[#737791] block mb-3">
                    Select Service
                  </label>
                  <Box sx={{ minWidth: 120 }}>
                    <FormControl fullWidth>
                      <InputLabel id="service-select-label">Service</InputLabel>
                      <Select
                        labelId="service-select-label"
                        value={service}
                        label="Service"
                        onChange={(e) => setService(e.target.value)}
                        sx={{
                          height: 52,
                          fontSize: 14,
                        }}
                      >
                        <MenuItem value="PAN Verification">
                          PAN Verification
                        </MenuItem>
                        <MenuItem value="GST Check">GST Check</MenuItem>
                        <MenuItem value="Aadhaar Match">Aadhaar Match</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                </div>

                {/* Priority & File Upload */}
                <div className="grid md:grid-cols-2 gap-5 lg:w-2/5 w-full">
                  <div>
                    <label className="text-[#737791] block mb-3">
                      Select Priority
                    </label>
                    <Box sx={{ minWidth: 120 }}>
                      <FormControl fullWidth>
                        <InputLabel id="priority-select-label">
                          Priority
                        </InputLabel>
                        <Select
                          labelId="priority-select-label"
                          value={priority}
                          label="Priority"
                          onChange={(e) => setPriority(e.target.value)}
                          sx={{
                            height: 52,
                            fontSize: 14,
                          }}
                        >
                          <MenuItem value="High">High</MenuItem>
                          <MenuItem value="Medium">Medium</MenuItem>
                          <MenuItem value="Low">Low</MenuItem>
                        </Select>
                      </FormControl>
                    </Box>
                  </div>
                  <div>
                    <label className="text-[#737791] block mb-3">
                      Upload file
                    </label>
                    <label
                      htmlFor="fileUpload"
                      className="cursor-pointer w-full bg-black rounded-lg p-4 md:text-[20px] text-[16px] text-white flex items-center justify-center gap-3"
                    >
                      <Image
                        src="/images/download-icon2.svg"
                        width={20}
                        height={20}
                        alt="icon"
                      />
                      Choose File
                      <input type="file" id="fileUpload" className="hidden" />
                    </label>
                  </div>
                </div>

                {/* Generate Button */}
                <div className="lg:w-1/5 w-full">
                  <button
                    type="button"
                    className="w-full rounded-lg md:text-[18px] text-[16px] font-semibold text-white bg-red p-4 cursor-pointer"
                  >
                    Generate Report
                  </button>
                </div>
              </div>
            </div>

            {/* Table Section */}
            <div className="mt-4 bg-white p-7 rounded-xl">
              {/* Table Header and Search */}
              <div className="flex flex-wrap items-center justify-between gap-5 mb-3">
                <h4 className="text-[20px] text-[#464E5F]">
                  Batch Management Data
                </h4>
                <form className="relative rounded-md overflow-hidden w-full md:w-auto">
                  <Image
                    className="absolute left-4 top-4"
                    src="/images/search-icon.svg"
                    alt="search"
                    height={20}
                    width={20}
                  />
                  <input
                    type="text"
                    name="mail"
                    className="form-control text-[12px] text-[#B5B7C0] bg-[#F9FBFF] border-0 md:w-96 w-full rounded-lg py-4 pl-12 pr-4 outline-0"
                    placeholder="Search"
                  />
                </form>
              </div>

              {/* Responsive Table */}
              <div className="overflow-x-auto w-full max-w-full">
                <table className=" w-full min-w-[800px] text-left">
                  <thead>
                    <tr className="text-nowrap border-b border-solid border-[#EEEEEE]">
                      <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                        Service Name
                      </th>
                      <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                        File Name
                      </th>
                      <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                        Date
                      </th>
                      <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                        Time
                      </th>
                      <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                        Priority
                      </th>
                      <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                        Batch Status
                      </th>
                      <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                        Batch File
                      </th>
                      <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                        Processed File
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="text-nowrap border-b border-solid border-[#EEEEEE]">
                      <td className="text-[#292D32] font-medium py-4 pr-5">
                        Premier Tax Advisors
                      </td>
                      <td className="text-[#292D32] font-medium py-4 pr-5">
                        tax.xml
                      </td>
                      <td className="text-[#292D32] font-medium py-4 pr-5">
                        03-05-2025
                      </td>
                      <td className="text-[#292D32] font-medium py-4 pr-5">
                        09:30:50
                      </td>
                      <td className="text-red font-medium py-4 pr-5">High</td>
                      <td className="text-green font-medium py-4 pr-5">
                        Active
                      </td>
                      <td className="text-red font-medium py-4 pr-5">
                        Auto-Generate
                      </td>
                      <td className="text-[#292D32] font-medium py-4 pr-5">
                        processed.xml
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
