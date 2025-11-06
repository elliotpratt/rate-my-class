import React, {useState, useEffect} from "react";
import { useParams } from "react-router-dom";
import ReviewCard from "./ReviewCard";

function ReviewPage() {
    const { courseID } = useParams();
    const [reviews, setReviews] = useState([{
        subject_course: "", 
        course_title: "", 
        num_reviews: 0, 
        avg_rating: 0, 
        category_ratings: [],
        reviews: []
    }]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3000/api/reviews', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify( courseID ), // send course ID to backend to fetch reviews
        })
        .then((res) => {
            if (!res.ok) {
            throw new Error('Network not responding');
            }
            return res.json();
        })
        .then((data) => {
            setReviews(data);
            setLoading(false);
        })
        .catch((err) => {
            console.error('Fetch error:', err);
            setLoading(false);
        });
    }, []);

    if (loading) return <p>Loading reviews...</p>;

    return (
        <div style={{ maxWidth: "700px", margin: "auto" }}>
            <h1>{courseID}</h1>
            <h1>{reviews[0].course_title}</h1>
            <h1>Number of reviews: {reviews[0].num_reviews}</h1>
            <h1>Rating: {reviews[0].avg_rating}</h1>
        </div>
    );
}

export default ReviewPage