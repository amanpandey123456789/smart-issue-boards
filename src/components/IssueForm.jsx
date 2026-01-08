import { useState } from "react";
import { db, auth } from "../firebase";
import { collection, addDoc, getDocs, serverTimestamp } from "firebase/firestore";

export default function IssueForm() {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");

  const submit = async () => {
    const snapshot = await getDocs(collection(db, "issues"));
    const similar = snapshot.docs.some(doc =>
      doc.data().title.toLowerCase().includes(title.toLowerCase())
    );

    if (similar && !confirm("Similar issue exists. Continue?")) return;

    await addDoc(collection(db, "issues"), {
      title,
      priority,
      status: "Open",
      createdBy: auth.currentUser.email,
      createdAt: serverTimestamp(),
    });

    alert("Issue created");
  };

  return (
    <>
      <h3>Create Issue</h3>
      <input placeholder="Title" onChange={e => setTitle(e.target.value)} />
      <select onChange={e => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <button onClick={submit}>Create</button>
    </>
  );
}
