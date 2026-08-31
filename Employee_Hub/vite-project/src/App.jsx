import { useState } from 'react';

import './App.css';
import EmployeeDashboard from './component/EmployeeDashboard';
import EmployeeCard from './component/EmployeeCard';
function App() {

  const employees = [
    {
      id: 1,
      name: "Ayush Negi",
      role: "Frontend Developer",
      department: "Engineering",
      status: "Active",
      email: "ayush@example.com",
      location: "Mohali, India"
    },
    {
      id: 2,
      name: "Rahul Sharma",
      role: "Backend Developer",
      department: "Engineering",
      status: "On Leave",
      email: "rahul@example.com",
      location: "Delhi, India"
    },
    {
      id: 3,
      name: "Priya Singh",
      role: "UI/UX Designer",
      department: "Design",
      status: "Active",
      email: "priya@example.com",
      location: "Mumbai, India"
    },
    {
      id: 4,
      name: "Arjun Mehta",
      role: "DevOps Engineer",
      department: "Infrastructure",
      status: "Active",
      email: "arjun@example.com",
      location: "Bangalore, India"
    },
    {
      id: 5,
      name: "Sneha Kapoor",
      role: "Product Manager",
      department: "Product",
      status: "On Leave",
      email: "sneha@example.com",
      location: "Pune, India"
    },
    {
      id: 6,
      name: "Rohan Verma",
      role: "Full Stack Developer",
      department: "Engineering",
      status: "Active",
      email: "rohan@example.com",
      location: "Hyderabad, India"
    },
    {
      id: 7,
      name: "Neha Gupta",
      role: "Data Analyst",
      department: "Analytics",
      status: "Active",
      email: "neha@example.com",
      location: "Chandigarh, India"
    },
    {
      id: 8,
      name: "Karan Malhotra",
      role: "QA Engineer",
      department: "Engineering",
      status: "On Leave",
      email: "karan@example.com",
      location: "Chennai, India"
    }
  ];

  const leave = employees.filter(
    (value) => value.status === "On Leave"
  ).length;

  const active = employees.filter(
    (value) => value.status === "Active"
  ).length;

  const total = employees.length;

  return (
    <>
      <div className="app">

        {/* Header */}
        <header className="app-header">
          <div className="header-content">
            <span className="header-badge">
              Employee Management
            </span>

            <h1>Good Morning, Ayush 👋</h1>

            <p>
              Manage your team and employee records
              from one place.
            </p>
          </div>
        </header>


        {/* Dashboard */}
        <main className="dashboard-container">

          <EmployeeDashboard
            employee={employees}
            leave={leave}
            active={active}
            total={total}
          />


          {/* Employee Section */}
          <section className="employee-section">

            <div className="section-header">
              <div>
                <h2>Team Members</h2>
                <p>
                  View and manage all your employees
                </p>
              </div>

              <span className="employee-count">
                {total} Employees
              </span>
            </div>


            <EmployeeCard
              employee={employees}
            />

          </section>

        </main>

      </div>
    </>
  )
}

export default App