import { useState, useContext } from "react";

import { collection, addDoc } from "firebase/firestore";

import { db } from "../firebase/config";
import { AuthContext } from "../context/AuthContext";

export default function CreateCommunity() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const { user } = useContext(AuthContext);

  const handleCreateCommunity = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "communities"), {
        name,
        description,
        creatorEmail: user.email,
        createdAt: new Date(),
      });

      alert("Community Created");

      setName("");
      setDescription("");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div>
      <h1>Create Community</h1>

      <form onSubmit={handleCreateCommunity}>
        <input
          type="text"
          placeholder="Community Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Create
        </button>
      </form>
    </div>
  );
}
