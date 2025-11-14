import React from "react";
import "./reviewCard.css";
import { read } from "fs";
import { Review } from '../types';

function ReviewCard({ rev }: { rev: Review }) {
  return (
    <div className="review-card">
      <div className="review-card-header">
        <div className="review-card-rating">{rev.overall}</div>
        <div className="review-card-info">
          <div className="review-card-names">
            <p className="review-card-author">{rev.name}</p>
            <p className="review-card-date">{rev.date.toDateString()}</p>
          </div>
          <p className="review-card-prof">Professor: {rev.professor}</p>
          <div className="review-card-metrics">
            <div><strong>Difficulty:</strong> {rev.difficulty}</div>
            <div><strong>Learning:</strong> {rev.learning}</div>
            <div><strong>Participation:</strong> {rev.participation}</div>
            <div><strong>Workload:</strong> {rev.workload}</div>
          </div>
        </div>
      </div>
      
      {rev.review && (
        <div className="review-card-comment">
          <p>{rev.review}</p>
        </div>
      )}
    </div>
  );
}

export default ReviewCard;