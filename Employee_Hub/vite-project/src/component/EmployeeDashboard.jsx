import React from 'react';

const EmployeeDashboard = (props) => {

  return (
    <div className="dashboard-stats">

      {/* Total Employees */}
      <div className="stat-card total-card">

        <div className="stat-icon">
          👥
        </div>

        <div className="stat-content">
          <h2>{props.total}</h2>
          <p>Total Employees</p>
        </div>

      </div>


      {/* Active Employees */}
      <div className="stat-card active-card">

        <div className="stat-icon">
          🟢
        </div>

        <div className="stat-content">
          <h2>{props.active}</h2>
          <p>Present</p>
        </div>

      </div>


      {/* Employees on Leave */}
      <div className="stat-card leave-card">

        <div className="stat-icon">
          🔴
        </div>

        <div className="stat-content">
          <h2>{props.leave}</h2>
          <p>On Leave</p>
        </div>

      </div>

    </div>
  );
};

export default EmployeeDashboard;