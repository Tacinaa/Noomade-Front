import React, { useState } from 'react';
import '../styles/trendCard.css';
import Modal from './Modal';
import CommentSection, { Comment } from './CommentSection';

type TrendCardProps = {
    id: number;
    image: string;
    titre: string;
    date: string;
    description: string;
    categorie: string;
    comments: Comment[];
    onClick?: () => void;
};

const TrendCard: React.FC<TrendCardProps> = ({ 
    image, 
    titre, 
    date, 
    description, 
    categorie, 
    comments: initialComments,
    onClick 
}) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [comments, setComments] = useState<Comment[]>(initialComments);

    const handleClick = () => {
        if (onClick) {
            onClick();
        } else {
            setIsModalOpen(true);
        }
    };

    const handleAddComment = (newComment: Omit<Comment, 'id' | 'date'>) => {
        const comment: Comment = {
            id: comments.length + 1,
            ...newComment,
            date: new Date().toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            })
        };
        setComments([...comments, comment]);
    };

    return (
        <>
            <div className="trend-card" onClick={handleClick}>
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

            {!onClick && (
                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                    <div className="modal-article">
                        <img src={image} alt={titre} className="modal-article-image" />
                        <span className="modal-article-category">{categorie}</span>
                        <h2 className="modal-article-title">{titre}</h2>
                        <p className="modal-article-date">{date}</p>
                        <p className="modal-article-description">{description}</p>
                        <CommentSection 
                            comments={comments}
                            onAddComment={handleAddComment}
                        />
                    </div>
                </Modal>
            )}
        </>
    );
};

export default TrendCard; 