// src/app/forum/topics/[id]/page.tsx
"use client";

import { useState, useEffect, FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import withAuth from "../../../../../components/auth/withAuth";
import Link from "next/link";

interface User {
  ID: number;
  user_name: string;
  email: string;
}

interface Topic {
  ID: number;
  title: string;
  content: string;
  user: User;
  view_count: number;
  created_at: string;
  updated_at: string;
  comments: Comment[];
}

interface Comment {
  ID: number;
  content: string;
  user: User;
  created_at: string;
}

interface Pagination {
  current: number;
  size: number;
  total: number;
  totalPages: number;
}

function TopicDetailPage() {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [commentsPagination, setCommentsPagination] = useState<Pagination>({
    current: 1,
    size: 10,
    total: 0,
    totalPages: 0,
  });

  const params = useParams();
  const router = useRouter();
  const topicId = params.id;

  useEffect(() => {
    if (!topicId) return;
    fetchTopic();
    fetchComments(1);
  }, [topicId]);

  const fetchTopic = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/v1/forum/topics/${topicId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setTopic(response.data.topic || null);
    } catch (err) {
      console.error("Failed to fetch topic:", err);
      setError("Failed to load topic. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchComments = async (page: number) => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/v1/forum/topics/${topicId}/comments?page=${page}&pageSize=${commentsPagination.size}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setComments(response.data.comments || []);
      setCommentsPagination(response.data.page || commentsPagination);
    } catch (err) {
      console.error("Failed to fetch comments:", err);
    }
  };

  const handlePageChange = (newPage: number) => {
    if (
      newPage >= 1 &&
      newPage <= commentsPagination.totalPages
    ) {
      fetchComments(newPage);
    }
  };

  const handleCommentSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setIsSubmitting(true);
    try {
      await axios.post(
        `http://localhost:8080/api/v1/forum/topics/${topicId}/comments`,
        { content: newComment },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setNewComment("");
      // Refresh comments after posting
      fetchComments(1);
    } catch (err) {
      console.error("Failed to post comment:", err);
      setError("Failed to post comment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-red-50">
        <div className="animate-pulse text-xl">Loading topic details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-red-50">
        <div className="text-red-500 bg-red-100 p-4 rounded-md">
          {error}
          <button
            onClick={() => router.back()}
            className="block mt-4 text-red-600 hover:underline"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="flex justify-center items-center h-screen bg-red-50">
        <div className="text-gray-700 bg-gray-100 p-4 rounded-md">
          Topic not found.
          <Link
            href="/forum"
            className="block mt-4 text-red-600 hover:underline"
          >
            Back to Forum
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-red-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <Link
            href="/forum"
            className="inline-flex items-center text-red-500 hover:underline"
          >
            ← Back to Forum
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="p-6">
            <h1 className="text-2xl font-serif font-bold mb-2">{topic.title}</h1>
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <span>Posted by {topic.user.user_name}</span>
              <span className="mx-2">•</span>
              <span>{formatDate(topic.created_at)}</span>
              <span className="mx-2">•</span>
              <span>{topic.view_count} views</span>
            </div>
            <div className="prose max-w-none py-4 border-b border-gray-100">
              <p className="whitespace-pre-line">{topic.content}</p>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-serif font-bold mb-4">Comments</h2>

        {/* Comment Form */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          <form onSubmit={handleCommentSubmit} className="p-4">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              rows={3}
              required
            />
            <div className="mt-3 flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? "Posting..." : "Post Comment"}
              </button>
            </div>
          </form>
        </div>

        {/* Comments List */}
        {comments.length > 0 ? (
          <div className="space-y-4 mb-6">
            {comments.map((comment) => (
              <div
                key={comment.ID}
                className="bg-white rounded-lg shadow-sm p-4"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="font-medium">{comment.user.user_name}</div>
                  <div className="text-sm text-gray-500">
                    {formatDate(comment.created_at)}
                  </div>
                </div>
                <p className="text-gray-700 whitespace-pre-line">
                  {comment.content}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg p-6 text-center">
            <p className="text-gray-600">
              No comments yet. Be the first to join the discussion!
            </p>
          </div>
        )}

        {/* Comments Pagination */}
        {commentsPagination.totalPages > 1 && (
          <div className="flex justify-center mt-6">
            <nav className="inline-flex rounded-md shadow">
              <button
                onClick={() => handlePageChange(commentsPagination.current - 1)}
                disabled={commentsPagination.current === 1}
                className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              {Array.from(
                { length: commentsPagination.totalPages },
                (_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => handlePageChange(i + 1)}
                    className={`relative inline-flex items-center px-4 py-2 border ${
                      commentsPagination.current === i + 1
                        ? "bg-red-100 text-red-600 border-red-500"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    } text-sm font-medium`}
                  >
                    {i + 1}
                  </button>
                )
              )}
              <button
                onClick={() => handlePageChange(commentsPagination.current + 1)}
                disabled={
                  commentsPagination.current === commentsPagination.totalPages
                }
                className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}

export default withAuth(TopicDetailPage);