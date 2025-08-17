"use client"
import withAuth from "../../../components/auth/withAuth";
import SideBar from "../../../components/bookshelf/sidebar";
import BookList from "../../../components/bookshelf/booklist";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";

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



function ReviewPage() {
    const [books, setBooks] = useState<Book[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    
    const searchParams = useSearchParams();
    const currentStatus = searchParams.get('status') || 'All';

    useEffect(() => {
        const fetchBooks = async () => {
            setIsLoading(true);
            try {
                const url = currentStatus === 'All' ? 'http://localhost:8080/api/v1/review/books' : `http://localhost:8080/api/v1/review/books?status=${currentStatus}`;
                const response = await axios.get(url, {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    }
                })
                const booksData = response.data
                console.log("URL requested:", url);
                console.log("Books fetched:", booksData);
                setBooks(response.data.books || []);
            }catch(error){
                console.error("Failed to fetch books:", error);
            }
            finally {
                setIsLoading(false);
            }
        }
        fetchBooks();
    }, [currentStatus]);
    

    // render the page
    return (
        <div className="flex h-screen w-full bg-red-200">
            <div className="flex w-1/4 h-full bg-yellow-100 sticky pl-40">
                <SideBar />
            </div>
            <div className="flex-1 p-4 overflow-y-auto">
                <h1 className="text-2xl font-bold font-serif mb-4">My Book Reviews</h1>
                <BookList books={books} isLoading={isLoading} />
            </div>
        </div>
    )
}

export default withAuth(ReviewPage);
