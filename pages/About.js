import React from "react";

export default function About() {
  return (
    <div className="container">
      {/* Hero Section */}
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-4">About FinanceGuide</h2>
        <p className="text-gray-700 text-lg">
          Welcome to FinanceGuide! Your personal finance management tool.
        </p>
      </div>

      {/* Feature / Mission Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-blue-600 font-semibold mb-2">Our Mission</h3>
          <p className="text-gray-700">
            At FinanceGuide, our mission is simple yet powerful —
to make money management effortless, transparent, and accessible for everyone.
We believe that financial literacy is not just a skill, but a life necessity. Whether you're a student learning to manage your first income, a working professional tracking expenses, or someone trying to build better savings habits, FinanceGuide is designed to guide you every step of the way.
          </p>
        </div>
        <div className="card">
          <h3 className="text-blue-600 font-semibold mb-2">Our Vision</h3>
          <p className="text-gray-700">
            To become a trusted financial companion that helps millions of people achieve stability, independence, and long-term financial growth.
          </p>
        </div>
        <div className="card">
          <h3 className="text-blue-600 font-semibold mb-2">Why Choose Us?</h3>
          <p className="text-gray-700">
            FinanceGuide empowers users to understand and manage their money with ease through real-time insights, simple tools, and a clean user-friendly design. With secure data handling, smart automation, and easy-to-use features, we help you build better financial habits and stay in control of your expenses—all in one reliable platform.
          </p>
        </div>
      </div>

      {/* Placeholder for Team or Additional Info */}
      <div className="mt-12 text-center">
        <h3 className="text-2xl font-bold text-blue-600 mb-4">Meet the Team</h3>
        <p className="text-gray-700">
          We are Moksh Bansal, Jaibir, and Aaditya Singh Rathod — a small team passionate about making money management simple and accessible. Each of us brings different skills to the table, and together we’re building FinanceGuide to help users track, understand, and improve their financial decisions with ease.
        </p>
      </div>
    </div>
  );
}
