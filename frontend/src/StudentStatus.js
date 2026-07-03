import { useEffect, useState, useCallback } from "react";
import axios from "axios";

function StudentStatus() {

  const roll = localStorage.getItem("rollno");
  const [data, setData] = useState([]);

  // ✅ Wrapped function to satisfy ESLint
  const loadComplaints = useCallback(() => {
    axios.get("http://localhost:5000/complaints")
      .then(res => {
        const filtered = res.data.filter(
          (x) => x.student_name === roll
        );
        setData(filtered);
      })
      .catch(err => console.log(err));
  }, [roll]);

  // ✅ No warning now
  useEffect(() => {
    loadComplaints();
  }, [loadComplaints]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Complaint Status</h1>

      {data.length === 0 ? (
        <p>No complaints found</p>
      ) : (
        data.map((c) => (
          <div key={c.id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
            <p><b>Complaint:</b> {c.complaint}</p>
            <p><b>Status:</b> {c.status}</p>
          </div>
        ))
      )}

    </div>
  );
}

export default StudentStatus;