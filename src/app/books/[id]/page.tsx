"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";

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

export default function BookPage() {
    const [book, setBook ] = useState<Book | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    
    const params = useParams();
    const bookID = params.id;

    useEffect(() => {
        if(!bookID) return;
        const fetchBook = async () => {
            setIsLoading(true);
            try {
                const url = `http://localhost:8080/api/v1/books/${bookID}`;
                const response = await axios.get(url, {
                    headers: {
                        "Authorization": `Bearer ${localStorage.getItem('token')}`,
                    }
                });
                console.log("Book fetched:", response.data);
                const BookData = response.data.book;
                setBook(BookData);
                console.log("Book data:", BookData);
            }catch(err){
                console.error("Failed to fetch book:", err);
            }finally{
                setIsLoading(false);
            }
        }
        fetchBook();
    }, [bookID]);

    if(isLoading) {
        return <div>Loading...</div>;
    }

    if(!book){
        return <div>No book found.</div>;
    }

    return (
    <div className="flex w-full h-screen bg-red-200">
        <div className="flex w-1/2 items-center flex-col h-screen bg-red-300">
            <div className="flex w-1/2 h-3/4 bg-red-100 ">
                <Image
                    src={book.cover_url || '/placeholder.png'}
                    alt={book.title}
                    width={400}
                    height={600}
                    className="object-cover w-full h-full"
                />
            </div>
            <div>
                <button className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600">
                    <Link href={`/books/${bookID}/edit`}>edit</Link>
                </button>
            </div>
        </div>
        <div>
            <div className="flex w-1/2">
                <div className="p-4">
                    <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
                    <p className="text-lg mb-2">Author: {book.author}</p>
                    <p className="text-md mb-2">ISBN: {book.isbn}</p>
                    <p className="text-md mb-2">Status: {book.status}</p>
                    {book.myRating && book.myRating > 0 ? (
                        <div className="mb-2">
                            <p className="text-md mb-2">My Rating:</p>
                            <div className="flex items-center">
                                {Array.from({ length: 5 }, (_, index) => (
                                    <span
                                        key={index}
                                        className={`h-6 w-6 ${index < book.myRating! ? 'text-yellow-500' : 'text-gray-300'}`}
                                    >
                                        ★
                                    </span>
                                ))}
                                <p className="text-md mb-2">My Comment: {book.myComment}</p>   
                            </div>
                        </div>
                    ) : null}
                </div>
            </div>
        </div>
    </div>
    )
}