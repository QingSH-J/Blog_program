import Link from "next/link";

export function Navbar(){
    return (
        <nav className="flex justify-start items-center space-x-6 px-8 py-3 sticky top-0 z-50 bg-red-100 w-full border-b border-red-200">
            <Link href="/" className="pl-50 font-bold font-mono text-xl text-red-500 hover:text-red-600">QsyRead</Link>
            <a href="/home" className="font-serif text-lg text-gray-900 hover:underline hover:text-gray-600">Home</a>
            <a href="/review" className="font-serif text-lg text-gray-900 hover:underline hover:text-gray-600">MyBooks</a>
            <a href="/contact" className="font-serif text-lg text-gray-900 hover:underline hover:text-gray-600">Browse</a>
            <a href="/browse" className="font-serif text-lg text-gray-900 hover:underline hover:text-gray-600">Community</a>

            <Link href="/register" className="pl-100 font-bold font-mono text-xl text-red-300 hover:text-gray-300">Sign Up</Link>
            <Link href="/login" className="pr-10 font-bold font-mono text-xl text-red-300 hover:text-gray-300">Login</Link>
        </nav>
    )
}