import React, { useState } from 'react';
import '../styles/commentSection.css';

export type Comment = {
    id: number;
    author: string;
    content: string;
    date: string;
};

type CommentSectionProps = {
    comments: Comment[];
    onAddComment: (comment: Omit<Comment, 'id' | 'date'>) => void;
};

const CommentSection: React.FC<CommentSectionProps> = ({ comments, onAddComment }) => {
    const [newComment, setNewComment] = useState('');
    const [author, setAuthor] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newComment.trim() && author.trim()) {
            onAddComment({
                author: author.trim(),
                content: newComment.trim(),
            });
            setNewComment('');
            setAuthor('');
        }
    };

    return (
        <div className="comment-section">
            <h3 className="comment-section-title">Commentaires ({comments.length})</h3>
            
            <form onSubmit={handleSubmit} className="comment-form">
                <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Ton prénom"
                    className="comment-input author-input"
                    required
                />
                <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Ton commentaire..."
                    className="comment-input comment-textarea"
                    required
                />
                <button type="submit" className="comment-submit">
                    Publier
                </button>
            </form>

            <div className="comments-list">
                {comments.map((comment) => (
                    <div key={comment.id} className="comment">
                        <div className="comment-header">
                            <span className="comment-author">{comment.author}</span>
                            <span className="comment-date">{comment.date}</span>
                        </div>
                        <p className="comment-content">{comment.content}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CommentSection; 