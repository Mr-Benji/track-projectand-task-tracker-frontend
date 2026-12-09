import { Link } from "react-router";
 function NotFoundPage() {
    return (
        <section>
            <h2 className="text-2xl font-bold">Page not found</h2>
            <p className="mt-2 text-gray-600">This address does not exist in Track Project and Task Tracker.</p>
            <Link to="/" className="inline-block mt-4 text-blue-600 underline">
                Back to Home
            </Link>
        </section>
    );
}
export default NotFoundPage;