// src/components/RaiseIssueModal.tsx
"use client";
import { ForgotPasswordModalProps } from "@/types/forgotpasswordtype";
import React, { useState } from "react";
import Image from "next/image";
import { AxiosError } from "axios";
import { toast } from "react-toastify";
import { postApi } from "@/axios/apiService";
import API_ENDPOINTS from "@/axios/apiEndpoints";
export default function RaiseIssueModal({
  isOpen,
  onClose,
  onConfirm,
}: ForgotPasswordModalProps) {
  if (!isOpen) return null;
  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm();
    }
    onClose();
  };
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  const [raiselssue, setRaiselssue] = useState("");
  const [formData, setFormData] = useState({ title: "", description: "" });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  interface IssueResponse {
    message: string;
    issue: {
      id: number;
      title: string;
      description: string;
      file_path: string;
      status: string;
      created_at: string;
      updated_at: string;
      user_id: number;
    };
  }

  const hendleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validation
    if (!formData.title.trim() || !formData.description.trim()) {
      toast.error("Please fill in all required fields");
      setIsSubmitting(false);
      return;
    }
    const submitData = new FormData();
    submitData.append("title", formData.title);
    submitData.append("description", formData.description);
    if (selectedFile) {
      submitData.append("file", selectedFile);
    }

    try {
      const response = await postApi<IssueResponse>(
        API_ENDPOINTS.ISSUE_STORE,
        submitData,
        true
      );
      toast.success(response.message || "Form Submitted Successfully");

      onClose();
    } catch (error: unknown) {
      const err = error as AxiosError<{ message: string }>;
      toast.error(err?.response?.data?.message || "Form Submit Failed");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <>
      <div
        id="popupOverlay"
        className="popup-overlay popupOverlay"
        onClick={handleOverlayClick}
      >
        <div className="popup-content2 bg-white relative rounded-lg overflow-hidden">
          <div className="popup-head p-6 bg-[#F6F6F7]">
            <button
              className="popup-close absolute right-4 top-4 text-3xl cursor-pointer border-0 bg-none"
              id="closePopupBtn"
              onClick={onClose}
            >
              ×
            </button>
            <h4 className="text-[22px] text-[#464E5F] font-bold mb-2">
              Raise an Issue
            </h4>
            <p className=" text-[#535862] font-normal">
              Fill in your issue details.
            </p>
          </div>
          <div className="popup-body p-6 flex flex-col gap-4">
            <form onSubmit={handleSubmit}>
              <div>
                <label className="text-[14px] block text-[#414651] mb-2">
                  Title*
                </label>
                <input
                  type="text"
                  name="title"
                  onChange={hendleInputChange}
                  className="form-control border border-[#D5D7DA] w-full  rounded-lg p-3 outline-0"
                  placeholder="What is your issue?"
                />
              </div>
              <div>
                <label className="text-[14px] block text-[#414651] mb-2">
                  Describe*
                </label>
                <textarea
                  onChange={hendleInputChange}
                  rows={5}
                  name="description"
                  className="form-control border border-[#D5D7DA] w-full  rounded-lg p-3 outline-0"
                  placeholder=""
                  defaultValue={""}
                />
              </div>
              <div className="border border-[#D5D7DA] w-full  rounded-lg p-3">
                <div className="upload-file">
                  <input type="file" onChange={handleFileChange} />
                  <Image
                    src="/images/upload-logo.svg"
                    width={46}
                    height={46}
                    alt="icon"
                  />
                </div>
                <p className="text-[14px] block text-[#535862] text-center">
                  <strong className="text-[#6941C6]">Click to upload</strong> or
                  drag and drop <br /> SVG, PNG, JPG or GIF (max. 800x400px){" "}
                </p>
                {selectedFile && (
                  <p className="text-sm text-green-600 text-center mt-2">
                    Selected: {selectedFile.name}
                  </p>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  className="text-center w-full text-[18px] text-[#414651] font-bold p-4 rounded-lg mt-5 border border-[#D5D7DA] hover:bg-sky-100 cursor-pointer"
                  id="cancelPopupBtn"
                  onClick={onClose}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="text-center w-full text-[18px] text-white font-bold p-4 rounded-lg bg-blue mt-5 cursor-pointer"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Issue"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
