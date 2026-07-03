import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const logout = () => {
  localStorage.removeItem("admin");
  window.location.href = "/admin-login";
};
  const [data, setData] = useState([]);
  

  const load = () => {

    axios
      .get("http://localhost:5000/complaints")
      .then((res) => {

        const sorted = res.data.sort((a, b) => {

          const order = {
            High: 1,
            Medium: 2,
            Low: 3
          };

          return order[a.priority] - order[b.priority];

        });

        setData(sorted);

      });

  };

  useEffect(() => {
    load();

  }, []);
  const resolve = (id) => {

    axios
      .put(`http://localhost:5000/complaint/${id}`)
      .then(() => load());

  };

  const getPriorityColor = (priority) => {

    if (priority === "High") {
      return "red";
    }

    if (priority === "Medium") {
      return "orange";
    }

    return "green";

  };

  const totalComplaints = data.length;

  const pendingComplaints = data.filter(
    (c) => c.status !== "Resolved"
  ).length;

  const resolvedComplaints = data.filter(
    (c) => c.status === "Resolved"
  ).length;

  const highPriority = data.filter(
    (c) => c.priority === "High"
  ).length;

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "1100px",
        margin: "auto"
      }}
    >

      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  }}
>
  <h1
    style={{
      margin: 0
    }}
  >
    Admin Dashboard
  </h1>

  <button
    onClick={logout}
    style={{
      padding: "10px 20px",
      backgroundColor: "red",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer"
    }}
  >
    Logout
  </button>
</div>

      {/* Statistics Cards */}

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "30px",
          flexWrap: "wrap"
        }}
      >

        <div
          style={{
            flex: "1",
            minWidth: "200px",
            padding: "20px",
            backgroundColor: "#007bff",
            color: "white",
            borderRadius: "10px"
          }}
        >
          <h3>Total Complaints</h3>
          <h2>{totalComplaints}</h2>
        </div>

        <div
          style={{
            flex: "1",
            minWidth: "200px",
            padding: "20px",
            backgroundColor: "#ffc107",
            color: "black",
            borderRadius: "10px"
          }}
        >
          <h3>Pending</h3>
          <h2>{pendingComplaints}</h2>
        </div>

        <div
          style={{
            flex: "1",
            minWidth: "200px",
            padding: "20px",
            backgroundColor: "#28a745",
            color: "white",
            borderRadius: "10px"
          }}
        >
          <h3>Resolved</h3>
          <h2>{resolvedComplaints}</h2>
        </div>

        <div
          style={{
            flex: "1",
            minWidth: "200px",
            padding: "20px",
            backgroundColor: "#dc3545",
            color: "white",
            borderRadius: "10px"
          }}
        >
          <h3>High Priority</h3>
          <h2>{highPriority}</h2>
        </div>

      </div>

      {/* Complaint Cards */}

      {data.map((c) => (

        <div
          key={c.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "20px",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"
          }}
        >

          <p>
            <b>Student:</b> {c.student_name}
          </p>

          <p>
            <b>Room:</b> {c.room_no}
          </p>

          <p>
            <b>Category:</b> {c.category}
          </p>

          <p>
            <b>Priority:</b>{" "}
            <span
              style={{
                color: getPriorityColor(c.priority),
                fontWeight: "bold"
              }}
            >
              {c.priority}
            </span>
          </p>

          <p>
            <b>Complaint:</b> {c.complaint}
          </p>

          <p>
            <b>Status:</b> {c.status}
          </p>

          {c.image_url && (

            <div>

              <p>
                <b>Complaint Image</b>
              </p>

              <img
                src={`http://localhost:5000/uploads/${c.image_url}`}
                alt="Complaint"
                width="250"
                style={{
                  borderRadius: "8px",
                  border: "1px solid gray"
                }}
              />

            </div>

          )}

          <br />

          {c.status !== "Resolved" && (

            <button
              onClick={() => resolve(c.id)}
              style={{
                padding: "10px 20px",
                backgroundColor: "green",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Resolve
            </button>

          )}

        </div>

      ))}

    </div>
  );
}

export default AdminDashboard;