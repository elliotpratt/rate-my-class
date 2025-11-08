import React, {useState, useEffect} from "react";
import { useParams } from "react-router-dom";
import ReviewCard from "./ReviewCard";
import { ClassItem } from "../types";
import { Review } from "../types";
import { useNavigate } from "react-router-dom";

function ReviewPage() {
    const { courseID } = useParams();
    const [classReviews, setReviews] = useState<ClassItem[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const handleBackButton = (e: React.FormEvent) => {
        e.preventDefault();
        navigate("/home");
    };

    useEffect(() => {
        fetch('http://localhost:4000/api/reviews', {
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
                course: v.course ?? "Unknown",
                review: v.review ?? "",
                name: v.name ?? "Anonymous Student",
                date: new Date(v.date) ?? new Date(2025,1,1),
                professor: v.professor ?? "",
                overall: v.overall ?? 0,
                difficulty: v.difficulty ?? 0,
                learning: v.learning ?? 0,
                participation: v.participation ?? 0,
                workload: v.workload ?? 0,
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

    if (loading) {
        return <p>loading</p>;
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <button 
                onClick={handleBackButton}
                className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                ← Back to Dashboard
            </button>
            <h1 className="text-2xl font-bold mb-4">{classReviews[0].code} - {classReviews[0].name}</h1>
            <h1>Number of reviews: {classReviews[0].totalReviews}</h1>
            <h1>Rating: {classReviews[0].overallRating.toFixed(1)}</h1>
            <ul>
                {classReviews[0].reviews.map((review) => (
                <ReviewCard rev={review} />
                ))}
            </ul>
        </div>
    );
}

export default ReviewPage