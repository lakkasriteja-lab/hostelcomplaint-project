import { useState } from "react";
import axios from "axios";

function StudentForm() {

  const rollno = localStorage.getItem("rollno");

  const [room, setRoom] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("");
  const [complaint, setComplaint] = useState("");
  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState("");

  const submit = () => {

    if (!room || !category || !priority || !complaint) {
      setMsg("All fields are required");
      return;
    }

    const formData = new FormData();

    formData.append("student_name", rollno);
    formData.append("room_no", room);
    formData.append("category", category);
    formData.append("priority", priority);
    formData.append("complaint", complaint);

    if (image) {
      formData.append("image", image);
    }

    axios.post(
      "http://localhost:5000/complaint",
      formData
    )
    .then(() => {

      setMsg("Complaint Submitted Successfully");

      setRoom("");
      setCategory("");
      setPriority("");
      setComplaint("");
      setImage(null);

    })
    .catch(() => {
      setMsg("Error submitting complaint");
    });

  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "50px auto",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
        backgroundColor: "#fff"
      }}
    >

      <h2 style={{ textAlign: "center" }}>
        Hostel Complaint Form
      </h2>

      <div style={{ marginBottom: "15px" }}>
        <label><b>Roll Number</b></label>

        <input
          type="text"
          value={rollno}
          disabled
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "5px"
          }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label><b>Room Number</b></label>

        <input
          type="text"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          placeholder="Enter Room Number"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "5px"
          }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label><b>Category</b></label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "5px"
          }}
        >
          <option value="">Select Category</option>
          <option value="Electrical">Electrical</option>
          <option value="Plumbing">Plumbing</option>
          <option value="Cleaning">Cleaning</option>
          <option value="Furniture">Furniture</option>
        </select>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label><b>Priority</b></label>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "5px"
          }}
        >
          <option value="">Select Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label><b>Upload Complaint Photo</b></label>

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          style={{
            width: "100%",
            marginTop: "5px"
          }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label><b>Complaint Description</b></label>

        <textarea
          rows="5"
          value={complaint}
          onChange={(e) => setComplaint(e.target.value)}
          placeholder="Describe your complaint"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "5px"
          }}
        />
      </div>

      <button
        onClick={submit}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px"
        }}
      >
        Submit Complaint
      </button>

      <button
        onClick={() => window.location.href = "/status"}
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "10px",
          backgroundColor: "green",
          color: "white",
          border: "none",
          borderRadius: "5px"
        }}
      >
        View My Complaints
      </button>

      <p
        style={{
          textAlign: "center",
          marginTop: "15px",
          color: "green",
          fontWeight: "bold"
        }}
      >
        {msg}
      </p>

    </div>
  );
}

export default StudentForm;