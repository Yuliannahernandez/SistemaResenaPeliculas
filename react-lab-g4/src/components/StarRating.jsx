import React from "react";

const StarRating = ({ value, onChange, readOnly = false }) => {
  const stars = [1, 2, 3, 4, 5];

  const handleClick = (starValue) => {
    if (!readOnly && onChange) {
      onChange(starValue);
    }
  };

  return (
    <div style={{ display: "flex", gap: "5px" }}>
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => handleClick(star)}
          disabled={readOnly}
          style={{
            background: "none",
            border: "none",
            fontSize: "24px",
            cursor: readOnly ? "default" : "pointer",
            color: star <= value ? "#FFD700" : "rgba(255, 255, 255, 0.2)",
            transition: "all 0.2s",
            padding: "0",
          }}
          onMouseEnter={(e) => {
            if (!readOnly) {
              e.target.style.transform = "scale(1.2)";
            }
          }}
          onMouseLeave={(e) => {
            if (!readOnly) {
              e.target.style.transform = "scale(1)";
            }
          }}
        >
          {star <= value ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
};

export default StarRating;