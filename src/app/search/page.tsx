"use client"

import { useState, useEffect, Suspense } from 'react';
import axios from 'axios';

import BookList from '../../../components/bookshelf/booklist';
import { useSearchParams } from 'next/navigation';

interface Book {
    ID   : number;
    title: string;
    author: string;
    cover_url: string;
    status: string;
    myRating: number | null;
    myComment: string;
    isbn: string;
}

function Search() {
    const [books, setBooks] = useState<Book[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const searchParams = useSearchParams();
    const query = searchParams.get('query') || '';

    useEffect(() => {
        if (!query){
            setBooks([]);
            setIsLoading(false);
            return;
        }
        const fetchSearchBooks = async () => {
            setIsLoading(true);
            try{
                const url = `http://localhost:8080/api/v1/search?query=${encodeURIComponent(query)}`;
                const response = await axios.get(url,{
                    headers:{
                        'Content-Type': 'application/json',
                    }
                })
                console.log("Book Data:", response.data);
                setBooks(response.data.books || []);
            }catch(err){
                console.error("Failed to fetch search results:", err);
            }finally{
                setIsLoading(false);
            }
        }
        fetchSearchBooks();
    },[query]);

    return (
        <div className="flex w-full h-screen bg-red-200">
            <div className="flex-1 p-4 overflow-y-auto">
                {query ? `the search results for "${query}"` : 'Please enter a search term.'}
            </div>
            <div className='flex-1 p-4 overflow-y-auto'>
                <BookList books={books} isLoading={isLoading} />
            </div>
        </div>
    )
}

export default function SearchPage() {
    return (
        <div className="flex w-full h-screen bg-red-200">
            <div className="flex-1 p-4 overflow-y-auto">
                <h1 className="text-2xl font-bold mb-4">Search Results</h1>
                <Suspense fallback={<div>Loading...</div>}>
                    <Search />
                </Suspense>
            </div>
        </div>
    );
}