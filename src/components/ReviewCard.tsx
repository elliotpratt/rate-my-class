import React from "react";
import "./reviewCard.css";
import { read } from "fs";

interface ReviewCardProps {
    rating: number;
    author: string;
    date: Date;
    writing: number;
    reading: number;
    difficulty: number;
    workload: number;
    tests: number;
    review: string;
}

function ReviewCard({ rating, author, date, writing, reading, difficulty, workload, tests, review }: ReviewCardProps) {
  return (
    <div className="review-card">
      <div className="review-card__header">
        <div className="review-card__rating">{rating}</div>
        <div className="review-card__info">
          <p className="review-card__author">{author || "Anonymous Student"}</p>
          <p className="review-card__date">{date.toDateString()}</p>
        </div>
      </div>

      <div className="review-card__metrics">
        <div><strong>Writing Load:</strong> {writing}</div>
        <div><strong>Reading Load:</strong> {reading}</div>
        <div><strong>Difficulty:</strong> {difficulty}</div>
        <div><strong>Work Load:</strong> {workload}</div>
        <div><strong>Test Heaviness:</strong> {tests}</div>
      </div>

      {review && (
        <div className="review-card__comment">
          <p>{review}</p>
        </div>
      )}
    </div>
  );
}

export default ReviewCard;