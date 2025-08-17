import Link from 'next/link';

export function Footer() {
    return (
        <footer>
            <div className="flex justify-center items-center bg-red-100 p-4">
                <p className="text-gray-600 text-sm">
                    © 2023 QsyRead. All rights reserved.
                </p>
            </div>
            <div className="flex justify-center items-center bg-red-200 p-4">
                <Link href="/privacy" className="text-gray-600 text-sm hover:underline">
                    Privacy Policy
                </Link>
                <span className="mx-2">|</span>
                <Link href="/terms" className="text-gray-600 text-sm hover:underline">
                    Terms of Service
                </Link>
            </div>
            <div className="flex justify-center items-center bg-red-300 p-4">
                <p className="text-gray-600 text-sm">
                    Follow us on 
                    <Link href="https://twitter.com" className="text-blue-500 hover:underline ml-1">
                        Twitter
                    </Link> and 
                    <Link href="https://facebook.com" className="text-blue-500 hover:underline ml-1">
                        Facebook
                    </Link>
                </p>
            </div>
        </footer>
    )
}