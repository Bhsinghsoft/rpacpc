"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { postApi } from "@/axios/apiService"
import API_ENDPOINTS from "@/axios/apiEndpoints"
import { AxiosError } from "axios"
import Cookies from "js-cookie";
interface SubscribeModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm?: () => void
  api_service_id?: string;
  onSuccess?: () => void;
}

interface SubscribeStatus {
api_service_id?: string;
}
interface SubscribeStatusResponse {
  data: {
    api_service_id?: string;
    status: boolean;
    data: SubscribeStatus;
    new_credit_balance:number;
  };
  message: string;
}

export default function SubscribeModal({ isOpen, onClose, onConfirm, api_service_id, onSuccess  }: SubscribeModalProps) {
  if (!isOpen) return null
 const [loading, setLoading] = useState(false);
  const [subscribeStatus, SetSubscribeStatus] = useState<SubscribeStatus>()


 const handleConfirm = async () => {
    try {
      setLoading(true);
      const response = await postApi<SubscribeStatusResponse>(
        API_ENDPOINTS.SUBSCRIBE_STATUS,
        { api_service_id }
      );

      toast.success(response.message);
      onConfirm?.();
      onClose();
       // ✅ Update credit balance in cookies
    const userCookie = Cookies.get("user");
    if (userCookie) {
      const user = JSON.parse(userCookie);
      user.credit_balance = response.data.new_credit_balance; // ✅ update balance
      Cookies.set("user", JSON.stringify(user)); // ✅ overwrite cookie
    }

      onSuccess?.(); 
    } catch (error: unknown) {
      const err = error as AxiosError<{ message: string }>;
      toast.error(err?.response?.data?.message || "Failed to update subscription");
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <>
      <div className="popupOverlay popup-overlay" onClick={handleOverlayClick}>
        <div className="popup-content bg-white relative rounded-lg overflow-hidden">
          <div className="popup-head p-6">
            <button
              className="closePopupBtn popup-close absolute right-4 top-4 text-3xl cursor-pointer border-0 bg-none"
              onClick={onClose}
            >
              ×
            </button>
            <Image src="/images/check-icon.svg" alt="icon" width={48} height={48} />
            <h4 className="text-[18px] text-[#464E5F] font-bold mb-2 mt-5">Subscribe Service</h4>
            <p className="text-[#535862] text-[14px] font-normal">To get started with the services, just subscribe.</p>
          </div>
          <div className="popup-body pt-0 p-6 flex flex-col gap-4">
            <div className="flex gap-3">
              <button
                type="button"
                className="cancelPopupBtn text-center w-full text-[16px] text-[#414651] font-bold p-4 rounded-lg mt-5 border border-[#D5D7DA] hover:bg-sky-100 cursor-pointer"
                onClick={onClose}
              >
                Cancel
              </button>
              <button
                type="button"
                className="text-center w-full text-[16px] text-white font-bold p-4 rounded-lg bg-green mt-5 cursor-pointer"
                onClick={handleConfirm}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
