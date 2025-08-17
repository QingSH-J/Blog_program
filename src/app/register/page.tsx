"use client";

import { useState, FormEvent } from "react";
import { useRouter} from "next/navigation";
import Link from "next/link";
import axios from "axios";

export default function RegisterPage(){
    //use useRouter to navigate after registration
    const router = useRouter();

    //State management for form inputs
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    })

    //manage the api loading state
    const [isLoading, setLoading] = useState(false);

    //manage the error state
    const [error, setError] = useState('');

    //manage the success state
    const [success, setSuccess] = useState('');

    //Event Handler
    //when the input changes, update the state
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    //when the form is submitted
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const response = await axios.post('http://localhost:8080/api/v1/auth/register', 
                {
                name : formData.name,
                email :    formData.email,
                password : formData.password,
                }
            );
            setSuccess('Registration successful! You can now login.');
            setLoading(false);
            //wait for 2 seconds and then navigate to the login page
            setTimeout(() => {
                        router.push('/login');
            }, 2000);
        }catch (err) {
            setLoading(false);
            if (axios.isAxiosError(err) && err.response) {
                // If the error is an Axios error with a response, extract the message
                setError(err.response.data.message || 'An error occurred during registration.');
            } else {
                // For other types of errors, set a generic error message
                setError('An unexpected error occurred. Please try again later.');
            }
        }finally{
            setLoading(false);
        }
    };

    return(
        <div className="flex w-full h-screen bg-red-100">
            <div className="flex items-center flex-col pt-[25vh] h-screen w-1/2 bg-red-300 gap-y-10">
                <p className="text-lg font-bold font-serif text-gray-800">
                    QsyRead
                </p>
                <p className="text-2xl font-bold font-serif text-gray-800">
                    The best place to read and share books
                </p>
                <p className="text-2xl font-bold font-serif text-gray-800">
                    Join us and explore a world of stories!
                </p>

            </div>

            <div className="flex h-screen w-1/2 bg-red-400">
                <div className="flex w-3/4 h-3/4 flex-col gap-y-6 m-auto bg-white rounded-lg shadow-lg p-8">
                    <p className="text-2xl font-bold font-serif text-gray-800 mb-4">
                        Create your Account
                    </p>
                    <form className="space-y-3" onSubmit={handleSubmit}>
                        <label htmlFor="name" className="font-serif font-bold block text-sm text-gray-700">
                            UserName
                        </label>
                        <div className="mt-2">
                            <input 
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="block w-2/3 rounded-md border-0 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:text-sm sm:leading-6 bg-red-100 p-2"
                            />
                        </div>

                        <label htmlFor="email" className="font-serif font-bold block text-sm text-gray-700">
                            Email
                        </label>
                        <div className="mt-2">
                            <input 
                                id="email"
                                name="email"        
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="block w-2/3 rounded-md border-0 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:text-sm sm:leading-6 bg-red-100 p-2"
                            />
                        </div>

                        <label htmlFor="password" className="font-serif font-bold block text-sm text-gray-700">
                            Password
                        </label>
                        <div className="mt-2">
                            <input 
                                id="password"
                                name="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="block w-2/3 rounded-md border-0 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:text-sm sm:leading-6 bg-red-100 p-2"
                            />
                        </div>
                        <div>
                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="w-2/3 bg-red-500 text-white font-bold py-2 px-4 rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                            >
                                {isLoading ? 'Registering...' : 'Register'}
                            </button>
                        </div>
                        <div>
                            <Link href="/login" className="text-red-300 hover:underline font-serif font-blod">
                                Already have an account? Login here 
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

