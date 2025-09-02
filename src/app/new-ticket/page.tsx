import React from 'react'

export default function NewTicket() {
  return (
    <>
      <div className="dashboard-right-bar">
      <div className="tab-content">

        <div className="dashboard-body md:pr-6 pt-6 gap-5 pb-10 md:px-6 px-6 bg-white rounded-xl lg:mr-6 mr-4 md:ml-6 ml-4 xl:ml-0">
  <div className="mb-5">
    <h4 className="text-[20px] text-[#464E5F] mb-2">Create Quick Ticket </h4>
    <p className="text-[#84818A]">Write and address new queries and issues </p>
  </div>
  <form>
    <div className="grid md:grid-cols-3 gap-5 mb-5">
      <div>
        <label className="text-[16px] block text-[#2E2A40] mb-1">Email</label>
        <input
          type="email"
          name="name"
          className="form-control text-[#757575] text-[14px] border border-[#E7E7E7] w-full  rounded-lg p-3 outline-0"
          placeholder="Type Email"
        />
      </div>
      <div>
        <label className="text-[16px] block text-[#2E2A40] mb-1">
          Request Ticket Type
        </label>
        <select className="form-control text-[14px] border border-[#E7E7E7] w-full  rounded-lg p-3 outline-0 text-[#757575]">
          <option value="Choose Type" >
            Choose Type
          </option>
          <option value="Choose Type">Choose Type</option>
        </select>
      </div>
      <div>
        <label className="text-[16px] block text-[#2E2A40] mb-1">
          Priority Status
        </label>
        <select className="form-control text-[14px] border border-[#E7E7E7] w-full  rounded-lg p-3 outline-0 text-[#757575]">
          <option value="Select Status" >
            Select Status
          </option>
          <option value="Select Status">Select Status</option>
        </select>
      </div>
    </div>
    <div>
      <label className="text-[16px] block text-[#2E2A40] mb-1">
        Ticket Body
      </label>
      <textarea
        className="form-control text-[14px] border border-[#E7E7E7] w-full  rounded-lg p-3 outline-0 text-[#757575]"
        rows={10}
        placeholder="Type ticket issue here.."
        defaultValue={""}
      />
    </div>
    <div className="md:text-right text-center">
      <button
        type="button"
        className="text-center text-[14px] text-white font-semibold py-4 px-10 rounded-lg bg-blue mt-5 cursor-pointer"
      >
        Send Ticket
      </button>
    </div>
  </form>
</div>


      </div>
      </div>
    </>
  )
}
