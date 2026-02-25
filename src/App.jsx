import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [filterType, setFilterType] = useState("ALL");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showLowAttendance, setShowLowAttendance] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        const studentsWithAttendance = data.map(student => ({
          ...student,
          attendance: Math.floor(Math.random() * 101)
        }));
        setStudents(studentsWithAttendance);
      });
  }, []);

  const getStatus = (attendance) =>
    attendance >= 75 ? "Present" : "Absent";

  const filteredStudents = students
    .filter(student => {
      if (filterType === "PRESENT") return student.attendance >= 75;
      if (filterType === "ABSENT") return student.attendance < 75;
      return true;
    })
    .filter(student => {
      if (showLowAttendance) return student.attendance < 75;
      return true;
    })
    .sort((a, b) => b.attendance - a.attendance);

  return (
    <div className="container">
      <div className="card">
        <h1>📊 Attendance Dashboard</h1>

        <div className="controls">
          <div className="filters">
            <button
              className={filterType === "ALL" ? "active" : ""}
              onClick={() => setFilterType("ALL")}
            >
              All
            </button>
            <button
              className={filterType === "PRESENT" ? "active" : ""}
              onClick={() => setFilterType("PRESENT")}
            >
              Present
            </button>
            <button
              className={filterType === "ABSENT" ? "active" : ""}
              onClick={() => setFilterType("ABSENT")}
            >
              Absent
            </button>
          </div>

          <label className="toggle">
            <input
              type="checkbox"
              checked={showLowAttendance}
              onChange={() => setShowLowAttendance(!showLowAttendance)}
            />
            Show &lt;75%
          </label>
        </div>

        <ul className="studentList">
          {filteredStudents.map(student => {
            const status = getStatus(student.attendance);
            const isSelected = selectedStudent === student.id;

            return (
              <li
                key={student.id}
                onClick={() => setSelectedStudent(student.id)}
                className={`studentRow ${isSelected ? "selected" : ""}`}
              >
                <div>
                  <h3>{student.name}</h3>
                  <p>{student.attendance}% Attendance</p>
                </div>

                <span
                  className={`badge ${
                    student.attendance >= 75 ? "green" : "red"
                  }`}
                >
                  {status}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}