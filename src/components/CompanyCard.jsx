import React from "react";
import { FaMapPin } from 'react-icons/fa'
import { IoMdPeople } from "react-icons/io";
import { FaCalendarAlt } from "react-icons/fa";
import { HiOutlineCurrencyRupee } from "react-icons/hi";

export default function CompanyCard({ company }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 ease-in-out border border-gray-100">
      <div className="flex items-start justify-between">
        <h2 className="text-xl font-bold text-gray-900 mb-2">{company.name}</h2>
        <span className="text-xs font-medium bg-indigo-100 text-indigo-700 py-1 px-3 rounded-full uppercase tracking-wider shadow-sm">
          {company.industry}
        </span>
      </div>
      <div className="space-y-2 mt-3 text-sm text-gray-600">
        <div className="flex items-center">
          <FaMapPin className="w-4 h-4 mr-2 text-indigo-500 flex-shrink-0" />
          <span>{company.location}</span>
        </div>
        <div className="flex items-center">
          <IoMdPeople className="w-4 h-4 mr-2 text-indigo-500 flex-shrink-0" />
          <span>{company.employees.toLocaleString()} Employees</span>
        </div>
        <div className="flex items-center">
          <FaCalendarAlt className="w-4 h-4 mr-2 text-indigo-500 flex-shrink-0" />
          <span>Founded in {company.founded}</span>
        </div>
        <div className="flex items-center">
          <HiOutlineCurrencyRupee className="w-4 h-4 mr-2 text-indigo-500 flex-shrink-0" />
          <span>{company.revenue} Crore Revenue</span>
        </div>
      </div>
    </div>
  );
}
