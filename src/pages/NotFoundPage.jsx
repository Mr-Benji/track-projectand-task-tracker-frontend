import { Link } from "react-router";
 function NotFoundPage() {
    return (
        <section>
            <h2 className="text-2x1 font-bold">page not found</h2>
            <p className="mt-2 text-gra-600">This address does not exist in Track project and Tak Tracker.</p>
            <Link to="/" className="inline-block mt-4 text-blue-600 underline">
                Back to Home
            </Link>
        </section>
    );
}
export default NotFoundPage;