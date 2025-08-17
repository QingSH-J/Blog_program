"use client";

import { Star } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

interface StarRatingProps {
    rating: number;
    onRatingChange: (rating: number) => void;
}

export default function StarRating({rating, onRatingChange}: StarRatingProps){
    const [hover, setHover] = useState(0);

    return (
        <div className="flex items-center">
            {[...Array(5)].map((_, index) => {
                const starRating = index + 1;
                return (
                    <button
                        key={starRating}
                        className={clsx("cursor-pointer", {
                            "text-yellow-500": starRating <= (hover || rating),
                            "text-gray-300": starRating > (hover || rating),
                        })}
                        onMouseEnter={() => setHover(starRating)}
                        onMouseLeave={() => setHover(0)}
                        onClick={() => onRatingChange(starRating)}
                    >
                        <Star fill="currentColor" />
                    </button>

                );
            })}
        </div>
    );
}