// // src/components/TaskList.js
// import React from "react";
// import axios from "axios";

// function TaskList({ tasks, onTaskDeleted }) {
//   const handleDelete = async (id) => {
//     await axios.delete(`http://localhost:8080/api/tasks/${id}`);
//     onTaskDeleted(); // refresh list after delete
//   };

//   return (
//     <div style={styles.container}>
//       <h2>📋 Task List</h2>
//       {tasks.length === 0 ? (
//         <p>No tasks available.</p>
//       ) : (
//         <ul style={styles.list}>
//           {tasks.map((t) => (
//             <li key={t.id} style={styles.item}>
//               <div>
//                 <strong>{t.title}</strong> - {t.description} ({t.status})
//               </div>
//               <button onClick={() => handleDelete(t.id)} style={styles.deleteBtn}>
//                 Delete
//               </button>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// const styles = {
//   container: {
//     textAlign: "center",
//     marginTop: "20px",
//   },
//   list: {
//     listStyle: "none",
//     padding: 0,
//   },
//   item: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     backgroundColor: "#f9f9f9",
//     margin: "8px auto",
//     padding: "10px 15px",
//     width: "60%",
//     borderRadius: "8px",
//     boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
//   },
//   deleteBtn: {
//     backgroundColor: "#dc3545",
//     color: "white",
//     border: "none",
//     borderRadius: "6px",
//     padding: "6px 12px",
//     cursor: "pointer",
//   },
// };

// export default TaskList;

// src/components/TaskList.js
import React from "react";
import axios from "axios";

function TaskList({ tasks, onTaskDeleted }) {
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:8080/api/tasks/${id}`);
    onTaskDeleted();
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📋 Task List</h2>
      {tasks.length === 0 ? (
        <p style={{ color: "#bbb" }}>No tasks available.</p>
      ) : (
        <ul style={styles.list}>
          {tasks.map((t) => (
            <li key={t.id} style={styles.item}>
              <div>
                <strong style={{ color: "#00bfff", fontSize: "1.1rem" }}>
                  {t.title}
                </strong>
                <div style={{ color: "#eee", marginTop: "4px" }}>
                  {t.description} <em style={{ color: "#ffcc00" }}>({t.status})</em>
                </div>
              </div>
              <button onClick={() => handleDelete(t.id)} style={styles.deleteBtn}>
                ✖
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
  },
  heading: {
    color: "#00bfff",
    marginBottom: "15px",
    fontWeight: "500",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background:
      "linear-gradient(145deg, rgba(255,255,255,0.05), rgba(0,0,0,0.4))",
    margin: "10px auto",
    padding: "15px 20px",
    width: "90%",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 191, 255, 0.2)",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  deleteBtn: {
    backgroundColor: "#ff4757",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "6px 12px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "all 0.3s ease",
  },
};

export default TaskList;
