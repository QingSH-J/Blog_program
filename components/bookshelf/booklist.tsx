"use client";

import Link from "next/link";
import BookCard from "./bookcard";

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

interface BookListProps {
    books: Book[];
    isLoading: boolean;
}

const SkeletonCard = () => (
    <div className="flex flex-col rounded-lg border bg-white shadow-sm animate-pulse">
      <div className="aspect-w-2 aspect-h-3 bg-gray-300"></div>
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        <div className="h-3 bg-gray-300 rounded w-1/2"></div>
      </div>
    </div>
);

export default function BookList({ books, isLoading }: BookListProps) {

    if(isLoading) {
        return (
            <div className="flex flex-wrap gap-4 p-4">
                {Array.from({ length: 6 }).map((_, index) => (
                    <SkeletonCard key={index} />
                ))}
            </div>
        );
    }

    if(books.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full">
                <p className="text-gray-500 font-serif text-lg">No books found.</p>
                <Link href="/new" className="mt-4 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600">
                    Add a new book
                </Link>
            </div>
        );
    }

    return (
        <div className="flex flex-wrap gap-4 p-4">
            {books.map((book, index) => (
                <div key={index} className="w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 p-2">
                    <BookCard book={book} />
                </div>
            ))}
        </div>
    )
}