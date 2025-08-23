"use client";

import { useState, useEffect } from 'react';
import withAuth from '../../../components/auth/withAuth';
import axios from 'axios';

// 添加类型定义
interface Chat {
  ID: number;
  Title: string;
  CreatedAt: string;
  UpdatedAt: string;
}

interface Message {
  ID: number;
  Content: string;
  Role: string;
  role: string;
  CreatedAt: string;
  content: string;
}

const ChatPage = () => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [currentChat, setCurrentChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [initialMessage, setInitialMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showNewChatForm, setShowNewChatForm] = useState(false);

  const API_URL = 'http://localhost:8080/api/v1';

  useEffect(() => {
    fetchChats();
  }, []);

  useEffect(() => {
    if (currentChat) {
      fetchChatMessages(currentChat.ID);
    }
  }, [currentChat]);

  const fetchChats = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/chat/list`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      setChats(response.data.chats || []);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch chats. Please ensure you are logged in.');
      console.error(err);
      setLoading(false);
    }
  };

  const fetchChatMessages = async (chatId: number) => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/chat/${chatId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      setMessages(response.data.messages || []);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch messages.');
      console.error(err);
      setLoading(false);
    }
  };

  const createNewChat = async () => {
    if (!initialMessage.trim()) {
      setError('Please enter an initial message');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(`${API_URL}/chat/new`, 
        { initialMessage },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      setChats([response.data.chat, ...chats]);
      setCurrentChat(response.data.chat);
      setInitialMessage('');
      setShowNewChatForm(false);
      setLoading(false);
      
      // Fetch messages for the new chat
      fetchChatMessages(response.data.chat.ID);
    } catch (err) {
      setError('Failed to create new chat.');
      console.error(err);
      setLoading(false);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !currentChat) return;
    
    try {
      setLoading(true);
      const response = await axios.post(
        `${API_URL}/chat/${currentChat.ID}/messages`, 
        { message: newMessage },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      setMessages(response.data.messages || []);
      setNewMessage('');
      setLoading(false);
    } catch (err) {
      setError('Failed to send message.');
      console.error(err);
      setLoading(false);
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-red-50">
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-red-200 shadow-sm">
          <div className="p-4 border-b border-red-100">
            <h2 className="text-xl font-serif font-bold text-red-700 mb-4">My Chats</h2>
            <button 
              onClick={() => setShowNewChatForm(!showNewChatForm)}
              className="w-full px-4 py-2 text-white bg-red-500 rounded hover:bg-red-600 transition-colors font-serif"
            >
              New Chat
            </button>

            {showNewChatForm && (
              <div className="mt-4 p-3 bg-red-50 rounded-md border border-red-100">
                <label className="block text-sm font-serif text-gray-700 mb-2">
                  Initial Message
                </label>
                <textarea
                  value={initialMessage}
                  onChange={(e) => setInitialMessage(e.target.value)}
                  placeholder="Type your first message..."
                  className="w-full p-2 border border-red-200 rounded focus:outline-none focus:ring-1 focus:ring-red-500 font-serif"
                  rows={3}
                />
                <button
                  onClick={createNewChat}
                  disabled={!initialMessage.trim() || loading}
                  className="w-full px-4 py-2 mt-2 text-white bg-red-500 rounded hover:bg-red-600 disabled:bg-red-300 transition-colors font-serif"
                >
                  {loading ? 'Creating...' : 'Start Chat'}
                </button>
              </div>
            )}
          </div>

          <div className="overflow-y-auto h-[calc(100vh-11rem)]">
            {loading && chats.length === 0 ? (
              <div className="flex justify-center items-center h-20">
                <div className="animate-pulse text-red-500">Loading...</div>
              </div>
            ) : (
              <>
                {chats.map((chat) => (
                  <div
                    key={chat.ID}
                    onClick={() => setCurrentChat(chat)}
                    className={`p-4 cursor-pointer hover:bg-red-50 transition-colors border-b border-red-100 ${
                      currentChat && currentChat.ID === chat.ID ? 'bg-red-100 border-l-4 border-red-500' : ''
                    }`}
                  >
                    <p className="font-medium font-serif truncate">{chat.Title || 'New Chat'}</p>
                    <p className="text-sm text-gray-500 truncate font-serif">
                      {formatDate(chat.UpdatedAt || chat.CreatedAt)}
                    </p>
                  </div>
                ))}
                {chats.length === 0 && !loading && (
                  <div className="p-4 text-center text-gray-500 font-serif">
                    No chats yet. Start a new conversation!
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex flex-col flex-1">
          {currentChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-red-200 bg-white shadow-sm">
                <h2 className="text-lg font-medium font-serif text-red-700">{currentChat.Title || 'Chat'}</h2>
              </div>
              
              {/* Messages Area */}
              <div className="flex-1 p-4 overflow-y-auto bg-red-50">
                {messages.length > 0 ? (
                  <div className="space-y-4">
                    {messages.map((msg, index) => (
                      <div
                        key={msg.ID || index}
                        className={`flex ${(msg.Role || msg.role || '').toLowerCase() == 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl p-3 rounded-lg ${
                            (msg.Role || msg.role || '').toLowerCase() === 'user'
                              ? 'bg-red-500 text-white'
                              : 'bg-white text-gray-800 border border-red-200'
                          }`}
                        >
                          <p className="whitespace-pre-wrap break-words font-serif">{msg.Content || msg.content}</p>
                          {msg.CreatedAt && (
                            <p className={`text-xs mt-1 ${(msg.Role || msg.role || '').toLowerCase() === 'user' ? 'text-red-100' : 'text-gray-500'}`}>
                              {formatTime(msg.CreatedAt)}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : loading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-pulse text-red-500">Loading messages...</div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-gray-500 font-serif">No messages yet</p>
                  </div>
                )}
              </div>
              
              {/* Message Input */}
              <form onSubmit={sendMessage} className="p-4 border-t border-red-200 bg-white">
                <div className="flex">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 p-2 border border-red-300 rounded-l focus:outline-none focus:ring-2 focus:ring-red-500 font-serif"
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim() || loading}
                    className="px-4 py-2 text-white bg-red-500 rounded-r hover:bg-red-600 disabled:bg-red-300 transition-colors font-serif"
                  >
                    {loading ? 'Sending...' : 'Send'}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex items-center justify-center h-full bg-red-50">
              <div className="text-center p-8 bg-white rounded-lg shadow-sm max-w-md">
                <h2 className="text-xl font-medium text-red-700 mb-4 font-serif">Welcome to Chat</h2>
                <p className="text-gray-600 mb-6 font-serif">Select an existing conversation or start a new one to begin chatting.</p>
                <button
                  onClick={() => setShowNewChatForm(true)}
                  className="px-6 py-2 text-white bg-red-500 rounded hover:bg-red-600 transition-colors font-serif"
                >
                  Start New Chat
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Error Message */}
      {error && (
        <div className="fixed bottom-4 right-4 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded shadow-md max-w-md">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-serif">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="ml-auto text-red-500 hover:text-red-700"
            >
              <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default withAuth(ChatPage);