import { useState } from "react";
import studentProfile from "../datas/student";

export default function StudentProfile() {
  const [isOnline, setIsOnline] = useState(studentProfile.isOnline);

  const handleSwitchStatus = () => {
    setIsOnline(!isOnline);
  };

  return (
    <div
      className="container"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        <img
          src={studentProfile.avatar}
          alt={studentProfile.fullName}
          style={{
            width: "150px",
            height: "150px",
          }}
        />

        <div>
          <h4>{studentProfile.fullName}</h4>
          <p
            style={{
              textAlign: "center",
              color: "#6c757d",
            }}
          >
            Student Profile Card
          </p>
          <h5>Student ID: {studentProfile.studentId}</h5>
        </div>
      </div>

      <div>
        <h4>Information</h4>
        <p
          style={{
            textAlign: "center",
            color: "#6c757d",
          }}
        >
          {studentProfile.fullName} ({studentProfile.studentId}) - class{" "}
          {studentProfile.className} subject {studentProfile.subject}
        </p>
        <h5>Class: {studentProfile.className}</h5>

        <h5>Subject: {studentProfile.subject}</h5>

        <h4>Hobbies</h4>

        <div style={{ display: "flex", gap: "10px" }}>
          {studentProfile.hobbies.map((h, index) => (
            <span key={index}>{h}</span>
          ))}
        </div>

        <h4>Current Student Status</h4>

        <p>
          {isOnline
            ? "Online - Student is available now"
            : "Offline - Student is not available now"}
        </p>

        <button onClick={handleSwitchStatus}>
          {isOnline ? "Switch to Offline" : "Switch to Online"}
        </button>
      </div>
    </div>
  );
}
