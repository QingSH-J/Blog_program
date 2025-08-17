"use client";

import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link"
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

interface BookCardProps {
    book: Book;
}

export default function BookCard({ book } : BookCardProps) {
    return (
    <Link href={`/books/${book.ID}`}>
        <div className="flex h-screen w-full items-center p-4 bg-red-200 rounded-lg shadow-md">
            <div
                className="flex w-1/2 bg-red-50"
            >
                <Image
                src={book.cover_url}
                alt="Book Cover"
                width={300}
                height={400}
                className="w-48 h-64 object-cover mb-4 rounded"
            />
            </div>

            <div
                className="flex flex-col w-1/2 p-4"
            >
                <h2 className="text-2xl font-serif font-bold mb-2">{book.title}</h2>
                <p className="text-lg font-serif text-gray-700 mb-2">Author: {book.author}</p>
                <p className="text-md font-serif text-gray-600 mb-4">ISBN: {book.isbn}</p>
                
                { book.myRating && book.myRating > 0 ? (
                    <div>
                        <p className="text-md font-serif text-gray-600 mb-2">My Rating:</p>
                        <div className="flex items-center">
                            {Array.from({ length: 5 }, (_, index) => (
                                <Star
                                    key={index}
                                    className={`h-6 w-6 ${index < book.myRating! ? 'text-yellow-500' : 'text-gray-300'}`}
                                    fill="currentColor"
                                />
                            ))}
                        </div>
                    </div>
                ) : (
                    <p className="text-md font-serif text-gray-600 mb-4">My Rating: Not Rated</p>
                )}
                <p className="text-md font-serif text-gray-600 mb-4">Status: {book.status}</p>
                <p className="text-md font-serif text-gray-600">Comment: {book.myComment || 'No Comment'}</p>

            </div>
        </div>
    </Link>
    )
}