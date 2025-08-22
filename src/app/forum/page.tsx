// src/app/forum/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import withAuth from "../../../components/auth/withAuth";
import { useRouter } from "next/navigation";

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

function ForumPage() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    current: 1,
    size: 10,
    total: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetchTopics(pagination.current);
  }, []);

  const fetchTopics = async (page: number) => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:8080/api/v1/forum/topics?page=${page}&pageSize=${pagination.size}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setTopics(response.data.topics || []);
      setPagination(response.data.page || pagination);
    } catch (err) {
      console.error("Failed to fetch topics:", err);
      setError("Failed to load forum topics. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      fetchTopics(newPage);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-red-200 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-serif font-bold">Book Discussion Forum</h1>
          <Link
            href="/forum/new"
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors"
          >
            Create New Topic
          </Link>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center my-12">
            <div className="animate-pulse">Loading forum topics...</div>
          </div>
        ) : topics.length > 0 ? (
          <>
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
              <table className="min-w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Topic
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Author
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Views
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {topics.map((topic) => (
                    <tr
                      key={topic.ID}
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => router.push(`/forum/topics/${topic.ID}`)}
                    >
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">
                          {topic.title}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-500">
                          {topic.user.user_name}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-500">
                          {topic.view_count}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-500">
                          {formatDate(topic.created_at)}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex justify-center mt-6">
                <nav className="inline-flex rounded-md shadow">
                  <button
                    onClick={() => handlePageChange(pagination.current - 1)}
                    disabled={pagination.current === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  {Array.from({ length: pagination.totalPages }, (_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => handlePageChange(i + 1)}
                      className={`relative inline-flex items-center px-4 py-2 border ${
                        pagination.current === i + 1
                          ? "bg-red-100 text-red-600 border-red-500"
                          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                      } text-sm font-medium`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => handlePageChange(pagination.current + 1)}
                    disabled={pagination.current === pagination.totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </nav>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">
              No topics found. Be the first to start a discussion!
            </p>
            <Link
              href="/forum/new"
              className="inline-block bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
            >
              Create New Topic
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default withAuth(ForumPage);