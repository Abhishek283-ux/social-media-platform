import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase/config";

export default function Communities() {
  const [communities, setCommunities] = useState([]);

  useEffect(() => {
    const fetchCommunities = async () => {
      try {
        const querySnapshot = await getDocs(
          collection(db, "communities")
        );

        const communityList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setCommunities(communityList);
      } catch (error) {
        console.log(error.message);
      }
    };

    fetchCommunities();
  }, []);

  return (
    <div>
      <h1>Communities</h1>

      {communities.map((community) => (
        <div key={community.id}>
          <h3>{community.name}</h3>

          <p>{community.description}</p>

          <hr />
        </div>
      ))}
    </div>
  );
}