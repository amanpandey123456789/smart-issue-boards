import { auth } from "../firebase";
import { signOut } from "firebase/auth";

export default function Navbar() {
  return (
    <>
      <p>Logged in as: {auth.currentUser.email}</p>
      <button onClick={() => signOut(auth)}>Logout</button>
    </>
  );
}
