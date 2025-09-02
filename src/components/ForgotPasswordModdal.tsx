"use client"

import type React from "react"
import Image from "next/image"
import { ForgotPasswordModalProps } from "@/types/forgotpasswordtype"

export default function ForgotPasswordModdal({ isOpen, onClose, onConfirm }: ForgotPasswordModalProps) {
if (!isOpen) return null;
     const handleConfirm = () => {
        if (onConfirm) {
          onConfirm()
        }
        onClose()
      }
    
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
