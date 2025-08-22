"use client"

import { useState, FormEvent, useEffect } from "react";
import axios from "axios";
import { constrainedMemory } from "process";

// interface for the form data from backend
interface ReadTimeData {
    ID: number;
    CreatedAt: string;
    UpdatedAt: string;
    DeletedAt: null | string;
    time: number;
    UserID: number;
}
export default function CommitCard() {
    const [data, setData] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    //record the weekly reading time
    const [weeklyData, setWeeklyData] = useState<ReadTimeData[]>([]);
    const [totalWeeklyTime, setTotalWeeklyTime] = useState(0);
    //const currentData = 0;

    useEffect(() => {
        // Fetch weekly readtime data from the backend
        fetchWeeklyData();
    }, []);

    // function in the useEffect to fetch weekly data
    const fetchWeeklyData = async () => {
        setIsLoading(true);
        try{
            const url = "http://localhost:8080/api/v1/readtime/weekly";
            const response = await axios.get(url, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json',
                }
            });
            setWeeklyData(response.data);
            console.log("Weekly data fetched:", response.data);
            const reads = response.data.reads
            if (Array.isArray(reads)){
                const total = reads.reduce((acc: number, read: ReadTimeData) => acc + read.time, 0);
                setTotalWeeklyTime(total);
                console.log("Total weekly time:", total);
            }else{
                console.warn("No weekly data available or data is not an array.");
            }
            console.log("Total weekly time:", totalWeeklyTime);
        }catch(err){
            console.error("Error fetching weekly data", err);
        }finally {
            setIsLoading(false);
        }
    }
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const value = parseInt(e.target.value, 10) || 0;
        setData(value);
    };
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        const Formdata = {
            data: data,
            date: new Date().toISOString(),
        };
        // Here you can handle the submission logic, e.g., sending data to an API
        try{
            const url = "http://localhost:8080/api/v1/readtime";
            const response = await axios.post(url, Formdata, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'application/json',
                }
            });
            console.log("submitted data:", Formdata);
            console.log("response from backend:", response);
            fetchWeeklyData(); // Refresh weekly data after submission
            setData(0); // Reset input field after submission
            setIsLoading(false);
        } catch (error) {
            console.error("Error submitting data:", error);
            setIsLoading(false);
        }finally {
            setData(0);
        }
    };
    return (
        <div className="flex flex-col items-center h-screen">
            <h1 className="text-2xl font-bold font-serif mb-4">Today Reading Time</h1>
            <p className="mb-4 font-serif font-bold">Please Input Your Reading Time Today</p>
            <form className="flex flex-col justify-center " onSubmit={handleSubmit}>
                <label className="flex rounded-md bg-red-300 p-2 mb-4">
                    <input type="number" onChange={handleChange} className="p-2" />
                    <button type="submit" className="ml-2 bg-blue-500 text-white p-2 rounded" >Submit</button>
                </label>
            </form>

            <div className="flex flex-col pt-1 items-center justify-center">
                <h1 className="text-2xl font-bold flex flex-col font-serif items-center justfiy-center">Weekly Reading Time</h1>
                <div className=" bg-green-200 flex flex-col rounded-md w-32 h-16 font-bold font-serif items-center justify-center">
                    {totalWeeklyTime}
                </div>
            </div>
        </div>
    );
}