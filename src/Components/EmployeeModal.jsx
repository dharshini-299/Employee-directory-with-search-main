import React from "react";

const EmployeeModal = ({ employee, onClose }) => {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative animate-scaleIn overflow-hidden dark:bg-gray-800">
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors duration-200 z-10 bg-white rounded-full p-1 shadow-sm dark:bg-gray-700"
          onClick={onClose}
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-8 px-6 dark:from-gray-700 dark:to-gray-800">
          <img
            src={employee.image}
            alt={employee.name}
            className="w-32 h-32 rounded-full mx-auto border-4 border-white shadow-lg object-cover dark:border-gray-600"
          />
        </div>
        
        <div className="p-6">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-1 dark:text-white">
            {employee.name}
          </h2>
          <p className="text-center text-blue-600 font-medium mb-6 dark:text-blue-400">{employee.department}</p>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg mr-4 dark:bg-blue-900/30">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                <a href={`mailto:${employee.email}`} className="text-blue-600 hover:underline dark:text-blue-400">{employee.email}</a>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg mr-4 dark:bg-green-900/30">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                <a href={`tel:${employee.phone}`} className="text-gray-800 dark:text-gray-200">{employee.phone}</a>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg mr-4 dark:bg-purple-900/30">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Joining Date</p>
                <p className="text-gray-800 dark:text-gray-200">{new Date(employee.joiningDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 flex justify-center space-x-4">
            <a href={`mailto:${employee.email}`} className="flex items-center bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 dark:bg-blue-600 dark:hover:bg-blue-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send Email
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeModal;