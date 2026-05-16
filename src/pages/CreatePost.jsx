import { useEffect, useState } from "react";

import {
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";

import {
  db,
  auth,
} from "../firebase/config";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [communityId, setCommunityId] = useState("");
  const [link, setLink] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [communities, setCommunities] = useState([]);

  useEffect(() => {
    const fetchCommunities = async () => {
      const querySnapshot = await getDocs(
        collection(db, "communities")
      );

      const communityList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setCommunities(communityList);
    };

    fetchCommunities();
  }, []);

  const handleCreatePost = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "posts"), {
        title,
        content,
        communityId,
        link,
        imageUrl,
        voteCount: 0,
        authorId: auth.currentUser?.uid,
        createdAt: serverTimestamp(),
      });

      alert("Post Created");

      setTitle("");
      setContent("");
      setCommunityId("");
      setLink("");
      setImageUrl("");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">
        Create Post
      </h1>

      <form
        onSubmit={handleCreatePost}
        className="flex flex-col gap-4"
      >
        {/* Title */}
        <input
          type="text"
          placeholder="Post Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="border p-2 rounded"
          required
        />

        {/* Content */}
        <textarea
          placeholder="Post Content"
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
          className="border p-2 rounded"
          rows="5"
        />

        {/* Link */}
        <input
          type="text"
          placeholder="Optional Link"
          value={link}
          onChange={(e) =>
            setLink(e.target.value)
          }
          className="border p-2 rounded"
        />

        {/* Image URL */}
        <input
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) =>
            setImageUrl(e.target.value)
          }
          className="border p-2 rounded"
        />

        {/* Community Select */}
        <select
          value={communityId}
          onChange={(e) =>
            setCommunityId(e.target.value)
          }
          className="border p-2 rounded"
          required
        >
          <option value="">
            Select Community
          </option>

          {communities.map((community) => (
            <option
              key={community.id}
              value={community.id}
            >
              {community.name}
            </option>
          ))}
        </select>

        {/* Submit */}
        <button
          type="submit"
          className="bg-orange-500 text-white py-2 rounded"
        >
          Create Post
        </button>
      </form>
    </div>
  );
}