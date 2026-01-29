import React from 'react'
import { AiFillHome, AiOutlineRight, AiFillCustomerService, AiFillMerge  } from "react-icons/ai";
import { FaFilter } from "react-icons/fa";
import { FaCodeBranch, FaClipboardUser, FaClipboard, FaCloud} from "react-icons/fa6";
import { FiSettings } from "react-icons/fi";
import { MdLocationOn , MdManageAccounts} from "react-icons/md";
import { TbReportSearch } from "react-icons/tb";
import { BsBuildingFillAdd } from "react-icons/bs";


function SideBar() {
  return (
    <div className="w-64 h-screen bg-gray-800 text-white p-4">
      <h4>minu</h4>
      <div className="flex flex-col mb-5">
        <a href="#" className="hover:text-gray-300 mb-2 flex items-center"><AiFillHome className='mr-2' />Dashboard</a>
        <a href="#" className="hover:text-gray-300 flex items-center"><FaFilter className='mr-2' /> Leads <AiOutlineRight className='ml-3' /></a>
        <a href="#" className="hover:text-gray-300 mb-2  flex items-center"> <FaCloud className='mr-2' /> Google Reviews</a>
        <a href="#" className="hover:text-gray-300 mb-2 flex items-center"><MdLocationOn className='mr-2' /> Itineraies</a>
        <a href="#" className="hover:text-gray-300 flex items-center"><MdManageAccounts className='mr-2' /> Accounts<AiOutlineRight className='ml-15' /></a>
        <a href='#' className="hover:text-gray-300 flex items-center mb-4">< TbReportSearch className='mr-2' /> Reports <AiOutlineRight className='ml-15' /></a>
        <a href='#' className="hover:text-gray-300 mb-2 flex items-center "><AiFillCustomerService className='mr-2' />Customer Support</a>
      </div>
      <div className="flex flex-col mb-5">
        <h6 className="mb-2">USER CONTROL</h6>
        <a className="hover:text-gray-300 flex items-center mb-2 ml-1.5"> <FiSettings className='mr-2' /> User Settings <AiOutlineRight className='ml-15' /></a>
        <a className="hover:text-gray-300 flex items-center mb-2 ml-1.5"><FaCodeBranch className='mr-2' />Master Settings <AiOutlineRight className='ml-15' /></a>
        <a className="hover:text-gray-300 flex items-center mb-2 ml-1.5"> <FaClipboardUser className='mr-2' /> HRM <AiOutlineRight className='ml-15' /></a>
        <a className="hover:text-gray-300 flex items-center mb-2 ml-1.5"><FaClipboard className='mr-2' /> Assets management <AiOutlineRight className='ml-10' /></a>
      </div>
      <div>
        <h6>PARTICIANTS</h6>
        <a className="hover:text-gray-300 flex items-center mb-2 ml-1.5">Itinerary Customers </a>
        <a className="hover:text-gray-300 flex items-center mb-2 ml-1.5">Partners</a>
        <a className="hover:text-gray-300 flex items-center mb-2 ml-1.5"><BsBuildingFillAdd className='mr-2' /> Suppliers <AiOutlineRight className='ml-15' /></a>
      </div>
      <div className="flex flex-col mb-5">
         <h6>MISCCELLANEOUS</h6>
      </div>
    </div>
  )
}

export default SideBar