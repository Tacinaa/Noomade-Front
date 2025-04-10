import React from "react";
import "../styles/tag.css";

type TagProps = {
  label: string;
  color?: string;
};

const Tag: React.FC<TagProps> = ({ label, color }) => {
  return (
    <span
      className="tag"
      style={{ backgroundColor: color ?? "#d1bfa3", color: "#535d4a" }}
    >
      {label}
    </span>
  );
};

export default Tag;
