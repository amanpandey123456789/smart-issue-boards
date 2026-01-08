import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import IssueList from "../components/IssueList";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Logged in as: <b>{user?.email}</b></p>

      <Link to="/create-issue">➕ Create Issue</Link>
      <br /><br />

      <IssueList />

      <br />
      <button onClick={() => signOut(auth)}>Logout</button>
    </div>
  );
};

export default Dashboard;
