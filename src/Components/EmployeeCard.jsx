import React from "react";

const EmployeeCard = ({ employee, onClick }) => {
  return (
    <div
      onClick={() => onClick(employee)}
      className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer group border border-transparent hover:border-blue-100 dark:bg-gray-800 dark:hover:border-gray-700"
    >
      <div className="relative">
        <img
          src={employee.image}
          alt={employee.name}
          className="w-28 h-28 rounded-full mx-auto mb-4 border-4 border-blue-100 group-hover:border-blue-200 shadow-sm object-cover transition-colors duration-300 dark:border-gray-700 dark:group-hover:border-gray-600"
        />
        <span className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-1/4 bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
          {employee.department.substring(0, 3)}
        </span>
        {employee.status === 'on_leave' && (
          <span className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/4 bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
            On Leave
          </span>
        )}
      </div>
      <h3 className="text-xl font-semibold text-center text-gray-800 mb-1 group-hover:text-blue-600 transition-colors duration-300 dark:text-white dark:group-hover:text-blue-400">
        {employee.name}
      </h3>
      <p className="text-sm text-gray-500 text-center mb-1 dark:text-gray-400">{employee.role}</p>
      <p className="text-xs text-gray-400 text-center mb-3 dark:text-gray-500">{employee.department}</p>
      
      {/* Performance Rating */}
      <div className="flex justify-center items-center mb-3">
        <div className="flex items-center bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
          <span className="text-yellow-500 text-sm mr-1">⭐</span>
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{employee.performance}</span>
        </div>
      </div>

      <div className="flex justify-center space-x-2">
        <a href={`mailto:${employee.email}`} className="text-blue-500 hover:text-blue-700 p-1 dark:text-blue-400 dark:hover:text-blue-300" onClick={(e) => e.stopPropagation()}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </a>
        <a href={`tel:${employee.phone}`} className="text-green-500 hover:text-green-700 p-1 dark:text-green-400 dark:hover:text-green-300" onClick={(e) => e.stopPropagation()}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default EmployeeCard;