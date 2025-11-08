import React from "react";
import "./reviewCard.css";
import { read } from "fs";
import { Review } from '../types';

function ReviewCard({ rev }: { rev: Review }) {
  return (
    <div className="review-card">
      <div className="review-card__header">
        <div className="review-card__rating">{rev.overall}</div>
        <div className="review-card__info">
          <p className="review-card__author">{rev.name}</p>
          <p className="review-card__date">{rev.date.toDateString()}</p>
        </div>
      </div>

      <div className="review-card__metrics">
        Professor: {rev.professor}
      </div>

      <div className="review-card__metrics">
        <div><strong>Difficulty:</strong> {rev.difficulty}</div>
        <div><strong>Learning:</strong> {rev.learning}</div>
        <div><strong>Participation:</strong> {rev.participation}</div>
        <div><strong>Workload:</strong> {rev.workload}</div>
      </div>

      {rev.review && (
        <div className="review-card__comment">
          <p>{rev.review}</p>
        </div>
      )}
    </div>
  );
}

export default ReviewCard;