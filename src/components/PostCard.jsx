import { Link } from "react-router-dom";

export default function PostCard({ post, handleVote }) {
  return (
    <div className="border rounded-xl p-4 mb-4 shadow bg-white">
      <h2 className="text-xl font-bold mb-2">
        {post.title}
      </h2>

      <p className="mb-3 text-gray-700">
        {post.content}
      </p>

      <p className="mb-3 font-semibold">
        Votes: {post.voteCount ?? 0}
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        <button
          onClick={() => handleVote(post.id, 1)}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          ⬆️ Upvote
        </button>

        <button
          onClick={() => handleVote(post.id, -1)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          ⬇️ Downvote
        </button>
      </div>

      <Link
        to={`/comments/${post.id}`}
        className="text-blue-500 hover:underline"
      >
        Comments
      </Link>
    </div>
  );
}