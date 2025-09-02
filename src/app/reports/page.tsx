"use client";

import API_ENDPOINTS from "@/axios/apiEndpoints";
import { getApi, postApi } from "@/axios/apiService";
import { AxiosResponse } from "axios";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

interface ReportItem {
  _id: string;
  createDate: string;
  reportType: string;
  fileName: string;
  fromDate: string;
  toDate: string;
  fileSize: string;
  status: string;
  fileUrl: string;
}

// interface ReportResponse {
//   _id:string;
//   reportType:string;
//   fileName:string;
//   fromDate:string;
//   toDate:string;
//   fileSize:string;
//   status:string;
//   fileUrl:string;
//   createDate:string;
//   createdAt:string;
//   updatedAt:string;

// }

export default function Reports() {
  const [reportData, setReportData] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(false);

  // Form States
  const [reportType, setReportType] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const fetchReports = async () => {
    try {
      const res = await getApi<ReportItem[]>(API_ENDPOINTS.REPORT_GET);

      // Check: Agar res me data property hai, toh AxiosResponse hai
      const reports = (res as AxiosResponse<ReportItem[]>).data ?? res;

      setReportData(reports);
    } catch (err) {
      toast.error("Failed to fetch reports");
      console.error(err);
    }
  };

  const handleGenerateReport = async () => {
    if (!reportType || !fromDate || !toDate) {
      toast.error("Please fill all fields");
      return;
    }

    const payload = {
      reportType,
      fileName: `${reportType}_report_${Date.now()}.pdf`,
      fromDate,
      toDate,
      fileSize: "1.50 MB",
      status: "Auto-Generate",
      fileUrl: `http://localhost:3000/uploads/${reportType}_report_${Date.now()}.pdf`,
    };

    try {
      await postApi(API_ENDPOINTS.REPORT_POST, payload);
      toast.success("Report Generated");
      fetchReports(); // refresh list
    } catch (err) {
      toast.error("Failed to generate report");
      console.error(err);
    }
  };

  const handleDownload = async (id: string, fileName: string) => {
    try {
      const res = (await getApi<Blob>(API_ENDPOINTS.REPORT_DOWNLOAD(id), {
        responseType: "blob",
      })) as AxiosResponse<Blob>; // ✅ cast needed

      const url = window.URL.createObjectURL(res.data);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      toast.error("Download failed");
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return (
    <div className="dashboard-right-bar">
      <div className="tab-content">
        <div className="dashboard-body md:pr-6 pr-4 gap-5 pb-10 xl:pl-0 md:pl-6 pl-4">
          <div
            className="bg-cover bg-no-repeat rounded-2xl md:px-10 md:pt-10 pb-36 px-5 pt-5"
            style={{ backgroundImage: 'url("/images/bg-blue.jpg")' }}
          >
            <h3 className="text-white md:text-[30px] text-[20px] font-extrabold md:mb-5 mb-3">
              Generate Report
            </h3>
            <p className="text-white text-[20px] font-normal">
              Generate your usage log report
            </p>
          </div>

          <div className="bg-white py-8 px-5 rounded-xl md:mx-10 mx-5 -mt-28">
            <div className="flex lg:flex-nowrap flex-wrap gap-5 items-end">
              <div className="lg:w-2/5 w-full">
                <label className="text-[#737791] block mb-2">
                  Select Report
                </label>

                <Box sx={{ minWidth: 120 }}>
                  <FormControl fullWidth>
                    <InputLabel id="service-select-label"> Report</InputLabel>
                    <Select
                      labelId="service-select-label"
                      value={reportType}
                      label="Service"
                      onChange={(e) => setReportType(e.target.value)}
                      sx={{
                        height: 50,
                        fontSize: 14,
                      }}
                    >
                      <MenuItem value="Summary">Summary</MenuItem>
                      <MenuItem value="Log">Log</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </div>

              <div className="grid md:grid-cols-2 gap-5 lg:w-2/5 w-full">
                <div>
                  <label className="text-[#737791] block mb-2">Date From</label>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="w-full border border-[#eee] px-4 py-3 outline-0 md:text-[20px] text-[16px] text-[#737791] rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-[#737791] block mb-2">Date To</label>
                  <input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="w-full border border-[#eee] px-4 py-3 outline-0 md:text-[20px] text-[16px] text-[#737791] rounded-lg"
                  />
                </div>
              </div>

              <div className="lg:w-1/5 w-full">
                <button
                  type="button"
                  onClick={handleGenerateReport}
                  className="w-full rounded-lg md:text-[18px] text-[16px] font-semibold text-white bg-red p-4 cursor-pointer"
                >
                  Generate Report
                </button>
              </div>
            </div>
          </div>

          {/* Report Table */}
          <div className="mt-4 bg-white p-7 rounded-xl">
            <div className="overflow-auto block">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-nowrap border-b border-[#EEEEEE]">
                    <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                      Create Date
                    </th>
                    <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                      Report Type
                    </th>
                    <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                      File Name
                    </th>
                    <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                      From Date
                    </th>
                    <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                      To Date
                    </th>
                    <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                      File Size
                    </th>
                    <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                      Status
                    </th>
                    <th className="text-[#B5B7C0] font-medium py-3 pr-5">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(reportData) &&
                    reportData.map((report, index) => (
                      <tr
                        key={report._id}
                        className="text-nowrap border-b border-[#EEEEEE]"
                      >
                        <td className="text-[#292D32] font-medium py-4 pr-5">
                          {new Date(report.createDate).toLocaleDateString()}
                        </td>
                        <td className="text-[#292D32] font-medium py-4 pr-5">
                          {report.reportType}
                        </td>
                        <td className="text-[#292D32] font-medium py-4 pr-5">
                          {report.fileName}
                        </td>
                        <td className="text-[#292D32] font-medium py-4 pr-5">
                          {report.fromDate.slice(0, 10)}
                        </td>
                        <td className="text-[#292D32] font-medium py-4 pr-5">
                          {report.toDate.slice(0, 10)}
                        </td>
                        <td className="text-[#292D32] font-medium py-4 pr-5">
                          {report.fileSize}
                        </td>
                        <td className="text-red font-medium py-4 pr-5">
                          {report.status}
                        </td>
                        <td className="text-[#292D32] font-medium py-4 pr-5">
                          <button
                            onClick={() =>
                              handleDownload(report._id, report.fileName)
                            }
                            className="cursor-pointer"
                          >
                            <Image
                              src="/images/download-icon.svg"
                              width={40}
                              height={40}
                              alt="Download"
                            />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
