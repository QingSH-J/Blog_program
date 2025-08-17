"use client";
import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

function HomePage() {
    const router = useRouter();
    const handleClick1 = () => {
        router.push('/review')
    }
    const handleClick2 = () => {
        router.push('/new')
    }
    const [query, setQuery] = useState('');
    
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.push(`/search?query=${encodeURIComponent(query)}`);
    }

    return (
        <div className="flex w-full h-screen bg-red-100">
            <div className="flex w-1/3 h-screen bg-red-200 items-center justify-center">
                <div className="flex w-2/3 h-2/3 flex-col items-center">
                    <h1 className="text-2xl font-bold mb-4">Want to read</h1>
                    <button 
                    onClick={handleClick1}
                    className="bg-green-400 text-white px-4 py-2 rounded hover:bg-blue-600">
                        Read
                    </button>
                </div>
            </div>
            <div className="flex w-1/3 h-screen bg-red-250 items-center justify-center">
                <div className="flex w-2/3 h-2/3 flex-col items-center">
                    <h1 className="text-2xl font-bold mb-4">Add a Book</h1>
                    <button className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-600"
                    onClick={handleClick2}>
                        Add Book
                    </button>
                </div>
            </div>
            <div className="flex w-1/3 h-screen bg-red-300 items-center justify-center">
                <div className="flex w-2/3 h-2/3 flex-col items-center">
                    <h1 className="text-2xl font-bold mb-4">Search a Book</h1>
                    <form className="flex w-full justify-center" onSubmit={handleSearch }>
                        <input 
                            type="search"
                            value={query}
                            placeholder="Search by title or author"
                            className="w-2/3 p-2 border border-gray-300 rounded"
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    <button className="bg-yellow-400 text-white px-4 py-2 rounded hover:bg-blue-600" type="submit">
                        Search
                    </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default HomePage;