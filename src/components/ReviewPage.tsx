import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ReviewCard from "./ReviewCard";
import { ClassItem } from "../types";
import { Review } from "../types";
import { useNavigate } from "react-router-dom";
import Asynch_Prof from './ProfSelector'

function ReviewPage() {
  const { courseID } = useParams();
  const [classInfo, setClass] = useState<ClassItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [prof, setProf] = useState<string | null>(null);
  const [professors, setProfessors] = useState<[]>([]);
  const navigate = useNavigate();

  const handleBackButton = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/home");
  };
  const handleFormButton = (e: React.FormEvent, classID: string) => {
    e.preventDefault();
    navigate(`/rating/${classID}`);
  };
  const handleProfChange = (e: React.SyntheticEvent<Element, Event>, value: null) => {
    e.preventDefault();
    setProf(value);
  };

  useEffect(() => {
    fetch('http://localhost:4000/api/reviews', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: courseID }), // send course ID to backend to fetch reviews
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network not responding');
        }
        return res.json();
      })
      .then((data) => {
        const course = data[0];
        const rev_mapped: Review[] = (course.reviews || []).map((v: any) => ({
          course: v.course ?? "Unknown",
          review: v.review ?? "",
          name: v.name ?? "Anonymous Student",
          date: new Date(v.date) ?? new Date(),
          professor: v.professor ?? "",
          overall: v.overall ?? 0,
          difficulty: v.difficulty ?? 0,
          learning: v.learning ?? 0,
          participation: v.participation ?? 0,
          workload: v.workload ?? 0,
        }));
        // Map backend rows to ClassItem; backend provides fields like subject_course and course_title.
        const mapped: ClassItem = {
          id: course.id ?? 0,
          code: course.subject_course ?? 'Unknown',
          name: course.course_title ?? 'No title',
          department: course.fcc_requirement_group ?? 'Unknown',
          professors: course.professors ?? [],
          overallRating: course.avg_rating ?? 0,
          totalReviews: course.num_reviews ?? 0,
          reviews: rev_mapped.sort((a, b) => b.date.getTime() - a.date.getTime()),  // sorts the reviews by date
        };
        setClass(mapped);
        setLoading(false);
        const profs = course.reviews.map((v: any) => v.professor ?? "");
        const uniqueProfs: any = [...(new Set(profs))];
        setProfessors(uniqueProfs);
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

      {classInfo && (
        <div>
          <h1 className="text-2xl font-bold mb-4">{classInfo.code} - {classInfo.name}</h1>
          <button onClick={(e) => handleFormButton(e, classInfo.code)}>
            Add a review
          </button>
          <h1>Number of reviews: {classInfo.totalReviews}</h1>
          <h1>Rating: {classInfo.overallRating.toFixed(1)}</h1>
          <Asynch_Prof handleChange={handleProfChange} profs={professors} />
          <ul>
            {classInfo.reviews.map((review) => (
              review.professor === (prof ?? review.professor) &&
              <ReviewCard rev={review} />
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}

export default ReviewPage;