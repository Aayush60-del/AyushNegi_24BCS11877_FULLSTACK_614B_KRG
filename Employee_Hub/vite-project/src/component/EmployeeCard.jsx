import { useState } from "react";

const EmployeeCard = (props) => {
  const [Emp, setEmp] = useState("");
  const [search, setSearch] = useState("");
  const [show, setShow] = useState(true);

  const info = props.employee;

  return (
    <div className="employee-section">

      <div className="employee-header">
        <div>
          <h1>Employees</h1>
          <p>Manage and search your team members</p>
        </div>
      </div>

      <div className="employee-search">

        <input
          type="text"
          placeholder="Search employee..."
          value={Emp}
          onChange={(e) => {
            setEmp(e.target.value);
          }}
        />

        <button
          className="search-btn"
          onClick={() => {
            if (Emp.trim() === "") {
              return;
            }

            setSearch(Emp);
            setShow(false);
          }}
        >
          🔍 Search
        </button>

        <button
          className="show-all-btn"
          onClick={() => {
            setShow(true);
            setEmp("");
            setSearch("");
          }}
        >
          Show All
        </button>

      </div>


      <div className="employee-grid">

        {show ? (

          info.map((value) => {
            return (
              <div className="employee-card" key={value.id}>

                <div className="employee-card-top">
                  <div className="employee-avatar">
                    {value.name.charAt(0)}
                  </div>

                  <div className="employee-status">
                    {value.status.toLowerCase() === "active"
                      ? "🟢 Active"
                      : "🔴 Leave"}
                  </div>
                </div>

                <h2>{value.name}</h2>

                <h3>{value.role}</h3>

                <p className="employee-department">
                  {value.department}
                </p>

                <div className="employee-details">
                  <p>📧 {value.email}</p>
                  <p>📍 {value.location}</p>
                </div>

              </div>
            );
          })

        ) : (

          info
            .filter((value) =>
              value.name
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map((value) => {

              return (
                <div className="employee-card" key={value.id}>

                  <div className="employee-card-top">
                    <div className="employee-avatar">
                      {value.name.charAt(0)}
                    </div>

                    <div className="employee-status">
                      {value.status.toLowerCase() === "active"
                        ? "🟢 Active"
                        : "🔴 Leave"}
                    </div>
                  </div>

                  <h2>{value.name}</h2>

                  <h3>{value.role}</h3>

                  <p className="employee-department">
                    {value.department}
                  </p>

                  <div className="employee-details">
                    <p>📧 {value.email}</p>
                    <p>📍 {value.location}</p>
                  </div>

                </div>
              );

            })

        )}

      </div>

    </div>
  );
};

export default EmployeeCard;