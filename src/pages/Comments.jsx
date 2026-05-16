import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "../firebase/config";

export default function Comments() {
  const { postId } = useParams();

  const [text, setText] = useState("");
  const [comments, setComments] = useState([]);

  const fetchComments = async () => {
    const q = query(
      collection(db, "comments"),
      where("postId", "==", postId)
    );

    const snapshot = await getDocs(q);

    const list = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setComments(list);
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const handleAddComment = async (e) => {
    e.preventDefault();

    await addDoc(collection(db, "comments"), {
      postId,
      text,
      createdAt: new Date(),
    });

    setText("");
    fetchComments();
  };

  return (
    <div>
      <h1>Comments</h1>

      <form onSubmit={handleAddComment}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write comment"
        />

        <button type="submit">
          Add
        </button>
      </form>

      <hr />

      {comments.map((c) => (
        <p key={c.id}>{c.text}</p>
      ))}
    </div>
  );
}