
import React from 'react';
import { MOCK_HOSPITALS } from '../constants';

const HospitalTable: React.FC = () => {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mt-8">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-bold text-[#004a99] uppercase tracking-wider">Hospital Name</th>
            <th className="px-6 py-4 text-left text-sm font-bold text-[#004a99] uppercase tracking-wider">Location</th>
            <th className="px-6 py-4 text-left text-sm font-bold text-[#004a99] uppercase tracking-wider">Contact</th>
            <th className="px-6 py-4 text-left text-sm font-bold text-[#004a99] uppercase tracking-wider">Key Specialty</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {MOCK_HOSPITALS.map((hospital) => (
            <tr key={hospital.id} className="hover:bg-blue-50 transition-colors">
              <td className="px-6 py-5 whitespace-nowrap">
                <div className="text-lg font-semibold text-gray-900">{hospital.name}</div>
              </td>
              <td className="px-6 py-5 whitespace-nowrap">
                <div className="text-lg text-gray-600">{hospital.location}</div>
              </td>
              <td className="px-6 py-5 whitespace-nowrap">
                <a href={`tel:${hospital.contact}`} className="text-lg font-medium text-[#004a99] hover:underline">
                  {hospital.contact}
                </a>
              </td>
              <td className="px-6 py-5 whitespace-nowrap">
                <span className="px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-[#004a99]">
                  {hospital.specialty}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HospitalTable;
