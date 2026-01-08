import { collection, onSnapshot, orderBy, query, doc, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../firebase";

const IssueList = () => {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "issues"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setIssues(data);
    });
    return () => unsub();
  }, []);

  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "issues", id), { status });
  };

  return (
    <div>
      <h3>All Issues</h3>

      {issues.map((issue) => (
        <div key={issue.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <h4>{issue.title}</h4>
          <p>{issue.description}</p>
          <p>Priority: {issue.priority}</p>
          <p>Status: {issue.status}</p>
          <p>Assigned To: {issue.assignedTo}</p>
          <p>Created By: {issue.createdBy}</p>

          {issue.status !== "Done" && (
            <button
              onClick={() =>
                updateStatus(
                  issue.id,
                  issue.status === "Open" ? "In Progress" : "Done"
                )
              }
            >
              Move to Next Status
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default IssueList;
