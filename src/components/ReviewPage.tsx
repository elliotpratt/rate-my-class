import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ReviewCard from "./ReviewCard";
import { ClassItem, Review } from "../types";
import Asynch_Prof from './ProfSelector';
import './reviewPage.css';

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

  const handleProfChange = (e: React.SyntheticEvent<Element, Event>, value: string | null) => {
    setProf(value);
  };

  useEffect(() => {
    fetch('http://localhost:4000/api/reviews', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: courseID }),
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

        const mapped: ClassItem = {
          id: course.id ?? 0,
          code: course.subject_course ?? 'Unknown',
          name: course.course_title ?? 'No title',
          department: course.fcc_requirement_group ?? 'Unknown',
          professors: course.professors ?? [],
          overallRating: course.avg_rating ?? 0,
          totalReviews: course.num_reviews ?? 0,
          reviews: rev_mapped.sort((a, b) => b.date.getTime() - a.date.getTime()),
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
  }, [courseID]);

  const getFilteredReviews = () => {
    if (!classInfo) return [];
    
    // If no professor is selected, show all reviews
    if (!prof) {
      return classInfo.reviews;
    }
    
    // Filter by selected professor
    return classInfo.reviews.filter(review => review.professor === prof);
  };

  const calculateRatingBreakdown = () => {
    const filtered = getFilteredReviews();
    
    // If no filtered reviews, use all reviews
    if (filtered.length === 0) {
      if (!classInfo || classInfo.reviews.length === 0) return null;
      
      let difficultySum = 0;
      let learningSum = 0;
      let participationSum = 0;
      let workloadSum = 0;
      let count = 0;

      classInfo.reviews.forEach(review => {
        if (review.difficulty && !isNaN(review.difficulty)) {
          difficultySum += Number(review.difficulty);
        }
        if (review.learning && !isNaN(review.learning)) {
          learningSum += Number(review.learning);
        }
        if (review.participation && !isNaN(review.participation)) {
          participationSum += Number(review.participation);
        }
        if (review.workload && !isNaN(review.workload)) {
          workloadSum += Number(review.workload);
        }
        count++;
      });

      if (count === 0) return null;

      return {
        difficulty: difficultySum / count,
        learning: learningSum / count,
        participate: participationSum / count,
        workload: workloadSum / count,
      };
    }

    // Calculate from filtered reviews
    let difficultySum = 0;
    let learningSum = 0;
    let participationSum = 0;
    let workloadSum = 0;
    let count = 0;

    filtered.forEach(review => {
      if (review.difficulty && !isNaN(review.difficulty)) {
        difficultySum += Number(review.difficulty);
      }
      if (review.learning && !isNaN(review.learning)) {
        learningSum += Number(review.learning);
      }
      if (review.participation && !isNaN(review.participation)) {
        participationSum += Number(review.participation);
      }
      if (review.workload && !isNaN(review.workload)) {
        workloadSum += Number(review.workload);
      }
      count++;
    });

    if (count === 0) return null;

    return {
      difficulty: difficultySum / count,
      learning: learningSum / count,
      participate: participationSum / count,
      workload: workloadSum / count,
    };
  };

  const RatingBar = ({ label, value, max = 5 }: { label: string; value: number; max?: number }) => {
    const percentage = (value / max) * 100;
    const displayValue = isNaN(value) ? 'NaN' : value.toFixed(1);
    
    return (
      <div className="rating-bar">
        <div className="rating-bar-header">
          <span className="rating-bar-label">{label}</span>
          <span className="rating-bar-value">{displayValue}</span>
        </div>
        {!isNaN(value) && (
          <div className="rating-bar-track">
            <div 
              className="rating-bar-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="loading-container">
        <p>Loading...</p>
      </div>
    );
  }

  if (!classInfo) {
    return (
      <div className="loading-container">
        <p>Class not found</p>
      </div>
    );
  }

  const ratingBreakdown = calculateRatingBreakdown();
  const filteredReviews = getFilteredReviews();

  return (
    <div className="review-page">
      {/* Header */}
      <div className="review-page-header">
        <button 
          onClick={handleBackButton}
          className="back-button"
        >
          ← Back to Class List
        </button>
        <a href="#" className="review-page-link">Review Page</a>
      </div>

      <div className="review-page-container">
        <div className="review-page-grid">
          {/* Left Sidebar */}
          <div className="sidebar">
            <div className="sidebar-card">
              {/* Course Code */}
              <h2 className="course-code">{classInfo.code}</h2>
              
              {/* Course Name */}
              <h3 className="course-name">{classInfo.name}</h3>
              
              {/* Professor/Department */}
              <p className="course-department">{classInfo.department}</p>
              
              {/* Description */}
              <p className="course-description">
                Fundamental concepts in biology including cell structure, genetics, and evolution
              </p>

              {/* Overall Rating */}
              <div className="overall-rating-section">
                <div className="overall-rating-number">{classInfo.overallRating.toFixed(1)}</div>
                <div className="overall-rating-label">Overall Rating</div>
                <div className="overall-rating-count">{classInfo.totalReviews} overall comments</div>
              </div>

              {/* Submit Button */}
              <button 
                onClick={(e) => handleFormButton(e, classInfo.code)}
                className="submit-review-button"
              >
                + Submit Review
              </button>

              {/* Professor Selector */}
              {professors.length > 0 && (
                <div className="professor-selector">
                  <Asynch_Prof handleChange={handleProfChange} profs={professors} />
                </div>
              )}

              {/* Rating Breakdown */}
              <div className="rating-breakdown">
                <h4 className="rating-breakdown-title">Rating Breakdown</h4>
                {ratingBreakdown && (
                  <>
                    <RatingBar label="Difficulty" value={ratingBreakdown.difficulty} />
                    <RatingBar label="Learning" value={ratingBreakdown.learning} />
                    <RatingBar label="Participate" value={ratingBreakdown.participate} />
                    <RatingBar label="Work Load" value={ratingBreakdown.workload} />
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Content - Reviews */}
          <div className="reviews-section">
            <h2 className="reviews-title">Student Reviews</h2>
            
            {filteredReviews.length === 0 ? (
              <div className="no-reviews">
                No reviews available
              </div>
            ) : (
              <div className="reviews-list">
                {filteredReviews.map((review, index) => (
                  <ReviewCard key={index} rev={review} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReviewPage;