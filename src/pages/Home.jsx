import { useContext } from "react";
import { signOut } from "firebase/auth";

import { AuthContext } from "../context/AuthContext";
import { auth } from "../firebase/config";

export default function Home() {
  const { user } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logout Successful");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div>
      <h1>SMP Home Page</h1>

      {user ? (
        <div>
          <h2>Welcome {user.email}</h2>

          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      ) : (
        <h2>No User Logged In</h2>
      )}
    </div>
  );
}