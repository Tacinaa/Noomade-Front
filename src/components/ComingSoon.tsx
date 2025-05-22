import { FaHourglassHalf } from 'react-icons/fa';
import '../styles/ComingSoon.css';

const ComingSoon = () => {
  return (
    <div className="coming-soon-container">
      <FaHourglassHalf size={60} className="icon" />
      <h1>Cette section arrive bientôt !</h1>
      <p>Elle est en cours... comme ta carrière 😉</p>
    </div>
  );
};

export default ComingSoon;