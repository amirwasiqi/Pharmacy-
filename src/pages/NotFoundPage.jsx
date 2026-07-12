import { Link } from "react-router-dom";
import Eyebrow from "../components/Eyebrow.jsx";
import Button from "../components/Button.jsx";

const NotFoundPage = () => (
  <div className="max-w-2xl mx-auto px-6 py-24 text-center">
    <Eyebrow>404</Eyebrow>
    <h1 className="font-display text-3xl font-semibold text-ivory mt-2">
      This shelf is empty.
    </h1>
    <p className="font-body text-muted mt-2">The page you're looking for doesn't exist.</p>
    <Link to="/" className="inline-block mt-6">
      <Button variant="secondary">Back to Home page</Button>
    </Link>
  </div>
);

export default NotFoundPage;
