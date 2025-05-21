import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import "../styles/starRating.css";

type Props = {
  note: number;
};

const StarRating: React.FC<Props> = ({ note }) => {
  const fullStars = Math.floor(note);
  const hasHalfStar = note % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="star-rating">
      {Array.from({ length: fullStars }, (_, i) => (
        <FaStar key={`full-${i}`} className="star filled" />
      ))}
      {hasHalfStar && <FaStarHalfAlt className="star half" />}
      {Array.from({ length: emptyStars }, (_, i) => (
        <FaRegStar key={`empty-${i}`} className="star empty" />
      ))}
      <span className="note-value">({note.toFixed(1)})</span>
    </div>
  );
};

export default StarRating;