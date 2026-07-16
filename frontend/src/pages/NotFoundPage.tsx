import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    className="not-found-v2"
  >
    <div className="not-found-v2__code">404</div>
    <h1 className="not-found-v2__title">Page Not Found</h1>
    <p className="not-found-v2__sub">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <div className="not-found-v2__link">
      <Link to="/" className="lv2-btn-primary">Back to Home</Link>
    </div>
  </motion.div>
);

export default NotFoundPage;
