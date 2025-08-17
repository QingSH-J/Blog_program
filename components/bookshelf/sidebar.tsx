"use client";

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';  
import clsx from 'clsx';

const shelves = [
    {name: 'All', key: 'All'},
    {name: 'Want to Read', key: 'WantToRead'},
    {name: 'Reading',      key: 'Reading'},
    {name: 'Read',         key: 'Read'},
]

export default function SideBar(){
    const searchParams = useSearchParams();
    const currentStatus = searchParams.get('status') || 'All';

    return (
        <div className="w-1/4 h-full bg-yellow-100 sticky flex flex-col items-center">
            <h2 className="font-serif font-bold text-2xl ">
                BookShelves
            </h2>
            <ul className="space-y-2">
                {shelves.map(shelf => (
                    <li key={shelf.key} >
                        <Link
                            href={shelf.key === 'All' ? 'review?All' : `review?status=${shelf.key}`}
                            className={clsx(
                                'block rounded-md px-4 py-2 text-gray-700'
                                , {
                                    'bg-red-200 font-bold font-serif': currentStatus === shelf.key,
                                    'hover:bg-red-300 font-bold font-serif hover:text-gray-900': currentStatus !== shelf.key
                                }
                            )}
                        >
                            {shelf.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
