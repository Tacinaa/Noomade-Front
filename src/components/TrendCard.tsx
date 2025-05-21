import React from 'react';
import '../styles/trendCard.css';

type TrendCardProps = {
    id: number;
    image: string;
    titre: string;
    date: string;
    description: string;
    categorie: string;
};

const TrendCard: React.FC<TrendCardProps> = ({ image, titre, date, description, categorie }) => {
    return (
        <div className="trend-card">
            <div className="trend-card-image">
                <img src={image} alt={titre} />
            </div>
            <div className="trend-card-content">
                <span className="trend-card-category">{categorie}</span>
                <h3 className="trend-card-title">{titre}</h3>
                <p className="trend-card-date">{date}</p>
                <p className="trend-card-description">{description}</p>
            </div>
        </div>
    );
};

export default TrendCard; 