"use client";
import { useState, FormEvent, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import axios from "axios";
import StarRating from "../../../../../components/ui/starrating";

export default function EditPage() {
    const router = useRouter();
    const params = useParams();
    const bookID = params.id;
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        coverUrl: '',
        status: '',
        myRating: 0,
        myComment: '',
        isbn: '',
    });

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    
    useEffect(() => {
        if (!bookID) return;
        const fetchBook = async () => {
            try {
                const url = `http://localhost:8080/api/v1/books/${bookID}`;
                const response = await axios.get(url, {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    }
                });
                setFormData({
                    title: response.data.book.title || '',
                    author: response.data.book.author || '',
                    coverUrl: response.data.book.coverUrl || '',
                    status: response.data.book.status || '',
                    myRating: response.data.book.myRating || 0,
                    myComment: response.data.book.myComment || '',
                    isbn: response.data.book.isbn || '',
                })
            }catch(err){
            setError('Failed to fetch book details.');
            console.error("Error fetching book:", err);
            }finally{
            setIsLoading(false);
            }
        };
        fetchBook();
    }, [bookID]);

    const handleRatingChange = (rating: number) => {
        setFormData((prev) => ({
            ...prev,
            myRating: rating,
        }))};

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === 'myRating' ? parseInt(value, 10) : value,
        }));
    };
    
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            const url = `http://localhost:8080/api/v1/books/${bookID}`;
            await axios.put(url, formData, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                }
            });
            router.push(`/books/${bookID}`);
        } catch (err) {
            setError('Failed to update book details.');
            console.error("Error updating book:", err);
        }
    };
    if (isLoading) {
        return <div>Loading...</div>;
    }
    if (error) {
        return <div className="text-red-300">{error}</div>;
    }
    return (
            <div className="flex w-full h-screen bg-red-100 items-center justify-center">
                <div className="flex flex-col w-2/3 bg-red-200 h-screen justify-center items-center">
                    <form onSubmit={handleSubmit} className="flex w-3/4 h-10/12 flex-col items-center gap-y-2 p-8 bg-white">
                        <label htmlFor="title" className="font-serif font-bold block text-sm text-gray-700">
                            Title
                        </label>
                        <div className="mt-1">
                                <input 
                                    id="title"
                                    name="title"        
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="font-serif font-bold block w-full rounded-md border-0 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:text-sm sm:leading-6 bg-red-100 p-2"
                                />
                        </div>
                        <label htmlFor="author" className="font-serif font-bold block text-sm text-gray-700">
                            Author
                        </label>
                        <div className="mt-1">
                                <input 
                                    id="author"
                                    name="author"        
                                    type="text"
                                    required
                                    value={formData.author}
                                    onChange={handleChange}
                                    className="font-serif font-bold block w-full rounded-md border-0 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:text-sm sm:leading-6 bg-red-100 p-2"
                                />
                        </div>
                        <label htmlFor="coverUrl" className="font-serif font-bold block text-sm text-gray-700">
                            Cover URL
                        </label>
                        <div className="mt-1 items-center justify-center">
                                <input 
                                    id="coverUrl"
                                    name="coverUrl"        
                                    type="text"
                                    required
                                    value={formData.coverUrl}
                                    onChange={handleChange}
                                    className="font-serif font-bold block w-full rounded-md border-0 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:text-sm sm:leading-6 bg-red-100 p-2"
                                />
                        </div>
                        <label htmlFor="status" className="font-serif font-bold block text-sm text-gray-700">
                            Status
                        </label>
                        <div className="mt-1 block w-40 rounded-md border-0 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:text-sm sm:leading-6 bg-red-100 p-2">
                            <select 
                            name="status" 
                            id="stauts"
                            value={formData.status}
                            onChange={handleChange}
                            className="block w-full rounded-md border-0 text-black font-serif font-bold placeholder:text-gray" >
                                <option value="WantToRead">Want to Read</option>
                                <option value="Reading">Reading</option>
                                <option value="Read">Read</option>  
                            </select>
                        </div>
                        
                        {/* Rating and Comment fields */}
                        {/* <label htmlFor="myRating" className="font-serif font-bold block text-sm text-gray-700">
                            My Rating
                        </label>
                        <div className="mt-2">
                            <input 
                                id="myRating"
                                name="myRating"
                                type="number"
                                min="0"
                                max="5"
                                value={formData.myRating ?? ''}
                                onChange={handleChange}
                                className="block w-full rounded-md border-0 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:text-sm sm:leading-6 bg-red-100 p-2" 
                                />
                        </div> */}
    
                        <label htmlFor="myRating" className="font-serif font-bold block text-sm text-gray-700">
                            My Rating
                        </label>
                        <StarRating rating={formData.myRating} onRatingChange={handleRatingChange} />
    
    
                        {/*Comment field */}
                        <label htmlFor="myComment" className="font-serif font-bold block text-sm">
                            <div>
                                <textarea 
                                    id="myComment"
                                    name="myComment"
                                    value={formData.myComment}
                                    onChange={handleChange}
                                    className="block w-full rounded-md border-0 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:text-sm sm:leading-6 bg-red-100 p-2"
                                    placeholder="Add your comment here..."
                                />
                            </div>
                        </label>
    
                        <label htmlFor="isbn" className="font-serif font-bold block text-sm text-gray-700">
                            ISBN
                        </label>
                        <div className="mt-1 items-center justify-center">
                                <input 
                                    id="isbn"
                                    name="isbn"        
                                    type="text"
                                    required
                                    value={formData.isbn}
                                    onChange={handleChange}
                                    className="font-serif font-bold block w-full rounded-md border-0 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:text-sm sm:leading-6 bg-red-100 p-2"
                                />
                        </div>
    
    
                        <button className="w-1/2 mt-2 bg-red-300 text-white font-bold py-2 px-4 rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2" type="submit" disabled={isLoading} onSubmit={handleSubmit}>
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        )
}