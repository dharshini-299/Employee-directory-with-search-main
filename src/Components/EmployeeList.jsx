import React, { useState, useEffect } from "react";
import { faker } from '@faker-js/faker';
import SearchBar from "./SearchBar";
import EmployeeCard from "./EmployeeCard";
import EmployeeModal from "./EmployeeModal";

// Function to generate realistic employee data
const generateEmployees = (count = 500) => {
  const departments = [
    "Engineering", "Human Resources", "Marketing", "Sales", 
    "Finance", "Operations", "IT Support", "Product Management",
    "Customer Success", "Research & Development"
  ];
  
  const roles = {
    "Engineering": ["Software Engineer", "Senior Developer", "Tech Lead", "DevOps Engineer", "QA Engineer", "Frontend Developer", "Backend Developer"],
    "Human Resources": ["HR Manager", "Recruiter", "HR Specialist", "Talent Acquisition", "HR Business Partner"],
    "Marketing": ["Marketing Manager", "Content Specialist", "SEO Analyst", "Social Media Manager", "Marketing Coordinator"],
    "Sales": ["Sales Executive", "Account Manager", "Business Development", "Sales Director", "Sales Representative"],
    "Finance": ["Financial Analyst", "Accountant", "Finance Manager", "CFO", "Bookkeeper"],
    "Operations": ["Operations Manager", "Operations Analyst", "Logistics Coordinator", "Supply Chain Manager"],
    "IT Support": ["IT Support Specialist", "System Administrator", "Help Desk Technician", "Network Engineer"],
    "Product Management": ["Product Manager", "Product Owner", "Product Analyst", "Head of Product"],
    "Customer Success": ["Customer Success Manager", "Support Specialist", "Account Executive", "Client Relations"],
    "Research & Development": ["Research Scientist", "R&D Engineer", "Innovation Manager", "Lab Technician"]
  };

  const performanceRatings = ["4.2", "4.5", "4.8", "4.0", "4.7", "4.9", "4.1", "4.6", "4.3", "4.4"];

  const employees = [];

  for (let i = 0; i < count; i++) {
    const department = faker.helpers.arrayElement(departments);
    const role = faker.helpers.arrayElement(roles[department]);
    const gender = faker.helpers.arrayElement(['male', 'female']);
    const firstName = faker.person.firstName(gender);
    const lastName = faker.person.lastName();
    
    employees.push({
      id: i + 1,
      name: `${firstName} ${lastName}`,
      department: department,
      role: role,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      phone: faker.phone.number('+1 (###) ###-####'),
      joiningDate: faker.date.between({ from: '2018-01-01', to: '2024-01-01' }).toISOString().split('T')[0],
      image: `https://randomuser.me/api/portraits/${gender === 'male' ? 'men' : 'women'}/${i % 100}.jpg`,
      performance: faker.helpers.arrayElement(performanceRatings),
      status: faker.helpers.arrayElement(['active', 'active', 'active', 'on_leave']), // 25% chance of being on leave
      location: faker.location.city(),
      skills: Array.from({ length: faker.number.int({ min: 3, max: 6 }) }, () => 
        faker.helpers.arrayElement([
          'JavaScript', 'React', 'Node.js', 'Python', 'Java', 'SQL', 'AWS', 
          'Communication', 'Leadership', 'Project Management', 'Data Analysis',
          'UI/UX Design', 'Marketing Strategy', 'Sales', 'Customer Service'
        ])
      )
    });
  }

  return employees;
};

const EmployeeList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [sortBy, setSortBy] = useState("name");
  const [currentPage, setCurrentPage] = useState(1);
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const employeesPerPage = 12;

  // Initialize employees on component mount
  useEffect(() => {
    const generatedEmployees = generateEmployees(520); // Generate 520 employees
    setEmployees(generatedEmployees);
    setIsLoading(false);
  }, []);

  // Extract unique departments
  const departments = [...new Set(employees.map(emp => emp.department))];

  // Filter and sort employees
  const filteredEmployees = employees
    .filter(emp => 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterDepartment === "" || emp.department === filterDepartment)
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "department") return a.department.localeCompare(b.department);
      if (sortBy === "date") return new Date(a.joiningDate) - new Date(b.joiningDate);
      if (sortBy === "performance") return parseFloat(b.performance) - parseFloat(a.performance);
      return 0;
    });

  // Pagination logic
  const indexOfLastEmployee = currentPage * employeesPerPage;
  const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage;
  const currentEmployees = filteredEmployees.slice(indexOfFirstEmployee, indexOfLastEmployee);
  const totalPages = Math.ceil(filteredEmployees.length / employeesPerPage);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterDepartment, sortBy]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading employees...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <SearchBar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm}
        filterDepartment={filterDepartment}
        setFilterDepartment={setFilterDepartment}
        departments={departments}
      />
      
      <div className="bg-white p-6 rounded-2xl shadow-md mb-8 flex flex-wrap items-center justify-between dark:bg-gray-800">
        <div className="mb-4 md:mb-0">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
            {filteredEmployees.length} Employee{filteredEmployees.length !== 1 ? 's' : ''} Found
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Showing {indexOfFirstEmployee + 1}-{Math.min(indexOfLastEmployee, filteredEmployees.length)} of {filteredEmployees.length}
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <span className="text-gray-600 dark:text-gray-300">Sort by:</span>
          <select 
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Name</option>
            <option value="department">Department</option>
            <option value="date">Joining Date</option>
            <option value="performance">Performance</option>
          </select>
        </div>
      </div>
      
      {filteredEmployees.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl shadow-md dark:bg-gray-800">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-700 mb-2 dark:text-gray-300">No employees found</h3>
          <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {currentEmployees.map((employee) => (
              <EmployeeCard
                key={employee.id}
                employee={employee}
                onClick={setSelectedEmployee}
              />
            ))}
          </div>
          
          {totalPages > 1 && (
            <div className="flex justify-center mt-8">
              <div className="flex items-center space-x-2 bg-white p-4 rounded-2xl shadow-md dark:bg-gray-800">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center dark:bg-blue-900 dark:text-blue-200 dark:hover:bg-blue-800"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>
                
                <div className="flex space-x-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          currentPage === pageNum 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                        } transition-colors duration-200`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center dark:bg-blue-900 dark:text-blue-200 dark:hover:bg-blue-800"
                >
                  Next
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </>
      )}
      
      <EmployeeModal 
        employee={selectedEmployee} 
        onClose={() => setSelectedEmployee(null)} 
      />
    </div>
  );
};

export default EmployeeList;