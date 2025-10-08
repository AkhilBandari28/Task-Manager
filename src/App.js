// // src/App.js
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import TaskForm from "./components/TaskForm";
// import TaskList from "./components/TaskList";

// function App() {
//   const [tasks, setTasks] = useState([]);

//   const fetchTasks = async () => {
//     try {
//       const res = await axios.get("http://localhost:8080/api/tasks");
//       setTasks(res.data);
//     } catch (error) {
//       console.error("Error fetching tasks:", error);
//     }
//   };

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   return (
//     <div style={styles.app}>
//       <div style={styles.container}>
//         <h1 style={styles.title}>📝 Task Manager</h1>
//         <TaskForm onTaskAdded={fetchTasks} />
//         <TaskList tasks={tasks} onTaskDeleted={fetchTasks} />
//       </div>
//     </div>
//   );
// }

// const styles = {
//   app: {
//     minHeight: "100vh",
//     // 🌈 Indigo gradient background (modern, clean)
//     background: "linear-gradient(135deg, #1e1b4b 0%, #3b82f6 50%, #e0e7ff 100%)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: "40px 20px",
//     fontFamily: "'Poppins', sans-serif",
//     animation: "fadeIn 1.5s ease-in-out",
//   },
//   container: {
//     background: "rgba(255, 255, 255, 0.08)",
//     borderRadius: "20px",
//     padding: "40px",
//     width: "90%",
//     maxWidth: "850px",
//     backdropFilter: "blur(12px)",
//     boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
//     color: "#fff",
//     animation: "slideUp 1.2s ease-out",
//   },
//   title: {
//     textAlign: "center",
//     fontSize: "2.8rem",
//     fontWeight: "700",
//     background: "linear-gradient(90deg, #a5b4fc, #6366f1)",
//     WebkitBackgroundClip: "text",
//     WebkitTextFillColor: "transparent",
//     marginBottom: "30px",
//     textShadow: "0 0 10px rgba(99, 102, 241, 0.6), 0 0 20px rgba(165, 180, 252, 0.4)",
//     letterSpacing: "1px",
//   },
// };

// // ✨ Global animations
// const styleSheet = document.createElement("style");
// styleSheet.innerHTML = `
//   @keyframes fadeIn {
//     0% { opacity: 0; }
//     100% { opacity: 1; }
//   }
//   @keyframes slideUp {
//     0% { transform: translateY(50px); opacity: 0; }
//     100% { transform: translateY(0); opacity: 1; }
//   }
// `;
// document.head.appendChild(styleSheet);

// export default App;

// src/App.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/tasks");
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={styles.app}>
      <div style={styles.container}>
        <h1 style={styles.title}>📝 Task Manager</h1>
        <TaskForm onTaskAdded={fetchTasks} />
        <TaskList tasks={tasks} onTaskDeleted={fetchTasks} />
      </div>
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #1e1b4b 0%, #3b82f6 50%, #e0e7ff 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
    fontFamily: "'Poppins', sans-serif",
    animation: "fadeIn 1.5s ease-in-out",
  },
  container: {
    background: "rgba(255, 255, 255, 0.12)",
    borderRadius: "20px",
    padding: "40px",
    width: "90%",
    maxWidth: "850px",
    backdropFilter: "blur(6px)", // reduced blur for sharper text
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
    color: "#fff",
    animation: "slideUp 1.2s ease-out",
  },
  title: {
    textAlign: "center",
    fontSize: "2.8rem",
    fontWeight: "700",
    color: "#a5b4fc", // solid color instead of gradient for sharpness
    marginBottom: "30px",
    textShadow: "0 0 10px rgba(99, 102, 241, 0.6), 0 0 20px rgba(165, 180, 252, 0.4)",
    letterSpacing: "1px",
  },
};

// ✨ Global animations
const styleSheet = document.createElement("style");
styleSheet.innerHTML = `
  @keyframes fadeIn {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }
  @keyframes slideUp {
    0% { transform: translateY(50px); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
  }
`;
document.head.appendChild(styleSheet);

export default App;
