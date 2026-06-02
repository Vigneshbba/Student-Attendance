import './App.css';
import { useState } from 'react';

function App() {

  const [students,setStudents] = useState([]);
  const [name,setName] = useState("");

  const addStudent = () =>
  {
    if(name.trim() === '') return;

    setStudents([
      ...students,
      {
        id:Date.now(),
        name,
        status:"Absent"
      }
    ]);
    setName("");
  };

  const markAttendance = (id, status) => {
    setStudents(
      students.map((student) =>
        student.id === id ? { ...student, status } : student
      )
    );
  };

  const presentCount = students.filter((student) => student.status === "Present").length;


  return (
    <div className="container">
        <h2>Student List</h2>
       <h1>Attendance Tracker</h1>
       <div className='add-box'>
        <input type='text' placeholder='Student Name' value={name} 
        onChange={(e) => setName(e.target.value)} />
        <button className='btn-primary' onClick={addStudent}>Add Student</button>
       </div>
         {
          students.map((student) =>
          (
            <div className='student-card'>
              <span>{student.name}</span>
              <div style={{display: 'flex', gap: '8px'}}>
            <button className='btn-present' onClick={() => markAttendance(student.id,"Present")}>Present</button>
            <button className='btn-absent' onClick={() => markAttendance(student.id,"Absent")}>Absent</button> 
              </div>
              <strong>{student.status}</strong>
            </div>
          ))
         }

         <div className='report'>
            <h2>Daily Report</h2>
            <div className='report-stats'>
              <div className='stat-card stat-total'>
                <div className='stat-number'>{students.length}</div>
                <div className='stat-label'>Total Students</div>
              </div>
              <div className='stat-card stat-present'>
                <div className='stat-number'>{presentCount}</div>
                <div className='stat-label'>Present</div>
              </div>
              <div className='stat-card stat-absent'>
                <div className='stat-number'>{students.length - presentCount}</div>
                <div className='stat-label'>Absent</div>
              </div>
            </div>
         </div>
      
    </div>
  );
}

export default App;
