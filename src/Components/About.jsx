import React from "react";

const About = () => {
  return (
    <section id="about" className="py-16 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">About Employee Directory</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Streamlining workplace connections through innovative technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Our Mission</h3>
              <p className="text-gray-600 dark:text-gray-300">
                To create seamless connections between team members, fostering collaboration and improving workplace communication across departments.
              </p>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-800 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Fast & Efficient</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Quickly find colleagues with our advanced search and filtering system, saving time and increasing productivity.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">Key Features</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "🔍", title: "Advanced Search", desc: "Find employees by name, department, or email" },
                { icon: "📱", title: "Responsive Design", desc: "Works perfectly on desktop and mobile devices" },
                { icon: "🌙", title: "Dark Mode", desc: "Easy on the eyes with dark theme support" },
                { icon: "📄", title: "Pagination", desc: "Navigate large directories with ease" },
                { icon: "📊", title: "Department Filter", desc: "Filter by specific departments" },
                { icon: "🎯", title: "Quick Contact", desc: "Direct email and phone access" }
              ].map((feature, index) => (
                <div key={index} className="text-center p-4">
                  <div className="text-2xl mb-3">{feature.icon}</div>
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-2">{feature.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Join Thousands of Happy Users</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Our Employee Directory is trusted by companies of all sizes to keep their teams connected and productive.
            </p>
            <div className="flex justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">500+</div>
                <div className="text-gray-600 dark:text-gray-300">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">50K+</div>
                <div className="text-gray-600 dark:text-gray-300">Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">99%</div>
                <div className="text-gray-600 dark:text-gray-300">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;