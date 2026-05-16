import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  increment,
  query,
  where,
  addDoc,
  orderBy,
} from "firebase/firestore";

import { db, auth } from "../firebase/config";
import PostCard from "../components/PostCard";
import Loader from "../components/Loader";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortType, setSortType] = useState("latest");

  // 🔥 Fetch posts with sorting
  const fetchPosts = async () => {
    try {
      setLoading(true);

      let q;

      if (sortType === "popular") {
        q = query(
          collection(db, "posts"),
          orderBy("voteCount", "desc")
        );
      } else {
        q = query(
          collection(db, "posts"),
          orderBy("createdAt", "desc")
        );
      }

      const querySnapshot = await getDocs(q);

      const postList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setPosts(postList);
      setLoading(false);
    } catch (error) {
      console.log(error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [sortType]);

  // 🔥 Reddit-style voting system
  const handleVote = async (postId, value) => {
    const user = auth.currentUser;

    if (!user) {
      alert("Login required");
      return;
    }

    const votesRef = collection(db, "votes");

    const q = query(
      votesRef,
      where("postId", "==", postId),
      where("userId", "==", user.uid)
    );

    const existing = await getDocs(q);

    const postRef = doc(db, "posts", postId);

    // 🟡 If user already voted
    if (!existing.empty) {
      const voteDoc = existing.docs[0];
      const prevVote = voteDoc.data().voteType;

      // same vote → remove vote
      if (prevVote === value) {
        await updateDoc(postRef, {
          voteCount: increment(-value),
        });

        await updateDoc(doc(db, "votes", voteDoc.id), {
          voteType: 0,
        });

        fetchPosts();
        return;
      }

      // change vote (up ↔ down)
      await updateDoc(postRef, {
        voteCount: increment(value * 2),
      });

      await updateDoc(doc(db, "votes", voteDoc.id), {
        voteType: value,
      });

      fetchPosts();
      return;
    }

    // 🆕 First vote
    await addDoc(votesRef, {
      postId,
      userId: user.uid,
      voteType: value,
    });

    await updateDoc(postRef, {
      voteCount: increment(value),
    });

    fetchPosts();
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-4">
        Posts Feed
      </h1>

      {/* 🔥 Sorting */}
      <select
        onChange={(e) => setSortType(e.target.value)}
        className="border p-2 rounded mb-4 w-full md:w-auto"
      >
        <option value="latest">Latest</option>
        <option value="popular">Popular</option>
      </select>

      {/* 🔥 Posts */}
      {loading ? (
        <Loader />
      ) : (
        posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            handleVote={handleVote}
          />
        ))
      )}
    </div>
  );
}