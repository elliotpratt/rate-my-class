import React from 'react';
import './card.css';

interface ClassCardProps {
    title: string;
    code: string;
    group: string;
    subgroup: string;
    rating: number;
    reviewCount: number;
}

function ClassCard({ title, code, group, subgroup, rating, reviewCount }: ClassCardProps) {
  return (
    <div className="class-card">
      <div className="class-card-left">
        <div className="class-info">
          <h3 className="class-title">
            {code} - {title}
          </h3>
          <div className="class-tags">
            <span className="class-tag">{group}</span>
            {subgroup == group ? null : <span className="class-tag">{subgroup}</span>}
          </div>
        </div>
      </div>

      <div className="class-card-right">
        <div className="class-rating">{rating.toFixed(1)}</div>
        <p className="class-reviews">{reviewCount} reviews</p>
      </div>
    </div>
  );
}

export default ClassCard;