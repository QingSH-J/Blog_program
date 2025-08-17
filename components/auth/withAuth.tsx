"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const withAuth = <P extends object>(WrappedComponent: React.ComponentType<P>) => {
    const AuthGuard = (props : P) => {
        const router = useRouter();
        const [isAuthenticated, setIsAuthenticated] = useState(false);

        useEffect(() => {
            const token = localStorage.getItem('token');
            if (token) {
                setIsAuthenticated(true);
            } else {
                router.replace('/register');
            }
        }, [router]);

        if (!isAuthenticated) {
            return (
                <div className="flex items-center justify-center h-screen">
                    <h1 className="text-2xl font-bold">Loading</h1>
                </div>
            )// or a loading spinner
        }
        return <WrappedComponent {...props} />;
    };
    return AuthGuard;
};

export default withAuth;
