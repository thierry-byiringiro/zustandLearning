import React, { useMemo } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import usePostStore from "../../stores/post";

function Post() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPost, posts } = usePostStore();

  const currentPost = useMemo(() => {
    const postId = Number(id);
    if (!postId || Number.isNaN(postId)) return null;
    return getPost(postId);
  }, [getPost, id]);

  if (!posts || posts.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
        <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl p-8 text-center border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">No posts loaded</h1>
          <p className="text-gray-600 mb-6">
            There are no posts in the store right now. Go back to posts list and reload if needed.
          </p>
          <Link
            to="/posts"
            className="inline-flex items-center justify-center px-6 py-3 font-medium text-white bg-blue-600 rounded-xl shadow-md hover:bg-blue-700 transition"
          >
            View Posts
          </Link>
        </div>
      </div>
    );
  }

  if (!currentPost) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-100 to-blue-50 p-6">
        <div className="max-w-lg w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Post not found</h1>
          <p className="text-gray-600 mb-6">The post you are looking for does not exist or has been removed.</p>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-6 py-3 border border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-sky-50 to-indigo-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
          <div className="bg-linear-to-r from-indigo-600 to-blue-600 p-8 text-white">
            <h1 className="text-3xl font-bold tracking-tight">{currentPost.title}</h1>
            <p className="mt-2 text-indigo-100 text-sm">Post ID: {currentPost.id}</p>
          </div>

          <div className="p-8">
            <p className="text-gray-700 leading-relaxed text-lg">
              {currentPost.body}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center px-5 py-2.5 border border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 transition"
              >
                Back
              </button>
              <Link
                to="/posts"
                className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
              >
                All Posts
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Post Insights</h2>
          <ul className="space-y-2 text-gray-600">
            <li>
              <strong className="text-gray-800">Word count:</strong> {currentPost.body.split(" ").length}
            </li>
            <li>
              <strong className="text-gray-800">Characters:</strong> {currentPost.body.length}
            </li>
            <li>
              <strong className="text-gray-800">Summary:</strong> {currentPost.body.slice(0, 80)}...
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Post;
