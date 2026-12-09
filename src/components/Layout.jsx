import {NavLink,Outlet} from "react-router";
function Layout() {
    const linkClass = ({isActive}) =>
        isActive 
    ? "px-3 py-2 rounded bg-blue-600 text-white"
    : "px-3 py-2 rounded text-gray-700 hover:bg-gray-200";

    return (
        <div>
            <header className="bg-white boarder-b border-gray-200">
                <div className="max-w-5x1 mx-auto px-6 py-4">
                    <h1 className="text-xl font-bond">Track Project and Task Tracker</h1>
                    <nav className="flex flex-wrap gap-2 mt-3">
                        <NavLink to="/" end className={linkClass}>Home</NavLink>
                        <NavLink to ="/projects" className={linkClass}>Projects</NavLink>
                        <NavLink to ="/members" className={linkClass}>Members</NavLink>
                        <NavLink to ="/skills" className={linkClass}>Skills</NavLink>
                        <NavLink to ="/workstations" className={linkClass}>Workstations</NavLink>
                        <NavLink to ="/tasks" className={linkClass}>Tasks</ NavLink>
                    </nav>
                </div>
            </header>
            <main className="max-w-5x1 mx-auto px-6 py-8">
                <Outlet />
            </main>
        </div>
    );
}
export default Layout;