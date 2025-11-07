import React, {useState, useEffect} from "react";
import { useParams } from "react-router-dom";
import ReviewCard from "./ReviewCard";
import { ClassItem } from "../types";
import { Review } from "../types";

interface ReviewPageProps {
    classItem: ClassItem;
    onBack: () => void;
}

function ReviewPage({ classItem, onBack }: ReviewPageProps) {
    const { courseID } = useParams();
    const [classReviews, setReviews] = useState<ClassItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3000/api/reviews', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify( {id: courseID} ), // send course ID to backend to fetch reviews
        })
        .then((res) => {
            if (!res.ok) {
            throw new Error('Network not responding');
            }
            return res.json();
        })
        .then((data) => {
            // Map backend rows to ClassItem; backend provides fields like subject_course and course_title.
            const rev_mapped: Review[] = (data[0].reviews || []).map((v: any) => ({
                course_number: v.course_number ?? "Unknown",
                review: v.review ?? "",
                name: v.name ?? "Anonymous Student",
                date: new Date(v.date) ?? new Date(2025,1,1),
                overall_rating: v.overall_rating ?? 0,
                writing_rating: v.writing_rating ?? 0,
                reading_rating: v.reading_rating ?? 0,
                difficulty_rating: v.difficulty_rating ?? 0,
                hw_load_rating: v.hw_load_rating ?? 0,
                test_heavy_rating: v.test_heavy_rating ?? 0,
            }));
            const mapped: ClassItem[] = (data || []).map((row: any, idx: number) => ({
                id: row.id ?? idx,
                code: row.subject_course ?? 'UNKNOWN',
                name: row.course_title ?? 'No title',
                department: 'Unknown',
                professor: row.professor ?? 'TBA',
                description: row.description ?? '',
                overallRating: row.avg_rating ?? 0,
                totalReviews: row.num_reviews ?? 0,
                reviews: rev_mapped,
            }));

            setReviews(mapped);
            setLoading(false);
        })
        .catch((err) => {
            console.error('Fetch error:', err);
            setLoading(false);
        });
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <button 
                onClick={onBack}
                className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                ← Back to Dashboard
            </button>
            <h1 className="text-2xl font-bold mb-4">{classItem.code} - {classItem.name}</h1>
            <p className="text-gray-600">Review page for {classItem.name} coming soon...</p>
            {/* <h1>Number of reviews: {classReviews[0].totalReviews}</h1>
            <h1>Rating: {classReviews[0].overallRating.toFixed(1)}</h1>
            <ul>
                {classReviews[0].reviews.map((rev) => (
                <ReviewCard rating={rev.overall_rating} author={rev.name} date={rev.date} writing={rev.writing_rating} reading={rev.reading_rating} difficulty={rev.difficulty_rating} workload={rev.hw_load_rating} tests={rev.test_heavy_rating} review={rev.review} />
                ))}
            </ul> */}
        </div>
    );
}

export default ReviewPage