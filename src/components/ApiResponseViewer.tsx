"use client";

import React, { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";


interface TableRow {
  field: string;
  details: string;
}

interface ApiResponseViewerProps {
  data: Record<string, any>; // e.g., data = { name: 'John', ... }
}

export default function ApiResponseViewer({ data }: ApiResponseViewerProps) {
  const [viewMode, setViewMode] = useState<"tabular" | "json">("tabular");

  const tableData: TableRow[] = Object.entries(data || {}).map(([field, details]) => ({
    field,
    details: String(details),
  }));

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="bg-white p-7 rounded-xl mt-5">
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <h4 className="text-[18px] font-semibold text-[#464E5F]">Response</h4>

        <div className="flex gap-3">
          {/* Tabs */}
          <ul className="inline-flex items-center bg-[#EFEFEF] p-1 rounded-md">
            <li>
              <button
                onClick={() => setViewMode("tabular")}
                className={`text-[#464E5F] flex items-center gap-2 rounded-md p-2 ${viewMode === "tabular" ? "bg-white text-[#006ABD]" : "hover:bg-white hover:text-[#006ABD]"}`}
              >
                <Image src="/images/tabular-icon.svg" alt="Tabular view" width={18} height={18} />
                Tabular
              </button>
            </li>
            <li>
              <button
                onClick={() => setViewMode("json")}
                className={`text-[#464E5F] flex items-center gap-2 rounded-md p-2 ${viewMode === "json" ? "bg-white text-[#006ABD]" : "hover:bg-white hover:text-[#006ABD]"}`}
              >
                <Image src="/images/json-icon.svg" alt="JSON view" width={18} height={18} />
                JSON
              </button>
            </li>
          </ul>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="bg-[#EFEFEF] hover:bg-[#dfd8d8] rounded-md py-3 px-4"
          >
            <Image src="/images/copy-icon2.svg" alt="Copy" width={18} height={18} />
          </button>
        </div>
      </div>

      {/* Data View */}
      <div className="mt-6">
        {viewMode === "tabular" ? (
          <table className="w-full text-sm">
            <tbody>
              {tableData.map((row, index) => (
                <tr key={index} className="border-b border-[#EEEEEE]">
                  <td className="text-[#292D32] font-medium w-3/5 py-4">{row.field}</td>
                  <td className="text-[#292D32] font-medium w-2/5 py-4">{row.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <pre className="bg-gray-100 p-4 rounded text-sm text-black overflow-x-auto">
            {JSON.stringify(data, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}
