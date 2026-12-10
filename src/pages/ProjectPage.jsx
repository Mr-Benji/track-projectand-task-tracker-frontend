import { useEffect, useState } from "react";
import { readError } from "../api/api";
import { createProject, deleteProject, getAllProjects, getProjectsByDepartment, updateProject } from "../services/projectService";
import Message from "../components/Message";

const emptyForm = { name: "", code: "", department: "", lead: "" };

function ProjectPage() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [form, setForm] = useState(emptyForm);
    const [message, setMessage] = useState({ text: "", ok: true });
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");

    const loadProjects = async () => {
        try {
            const res = await getAllProjects();
            setProjects(res.data);
            setError("");
        } catch (err) {
            setError(readError(err));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProjects();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const resetForm = () => {
        setForm(emptyForm);
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = editingId ? await updateProject(editingId, form) : await createProject(form);
            setMessage({ text: res.data, ok: true });
            resetForm();
            loadProjects();
        } catch (err) {
            setMessage({ text: readError(err), ok: false });
        }
    };

    const handleEdit = (project) => {
        setForm({
            name: project.name,
            code: project.code,
            department: project.department,
            lead: project.lead,
        });
        setEditingId(project.id);
    };

    const handleDelete = async (project) => {
        if (!window.confirm("Delete the project " + project.name + "?")) return;
        try {
            const res = await deleteProject(project.id);
            setMessage({ text: res.data, ok: true });
            if (editingId === project.id) resetForm();
            loadProjects();
        } catch (err) {
            setMessage({ text: readError(err), ok: false });
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        try {
            const res = await getProjectsByDepartment(search);
            setProjects(res.data);
            setError("");
        } catch (err) {
            setError(readError(err));
        }
    };

    const handleShowAll = () => {
        setSearch("");
        loadProjects();
    };

    return (
        <section>
            <h2 className="text-2xl font-bold">Projects</h2>

            <form
                onSubmit={handleSubmit}
                className="mt-6 flex flex-wrap items-end gap-3 bg-white p-4 border border-gray-200 rounded"
            >
                <label className="flex flex-col text-sm font-semibold text-gray-700">
                    Name
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="mt-1 border border-gray-300 rounded px-3 py-2 font-normal"
                    />
                </label>
                <label className="flex flex-col text-sm font-semibold text-gray-700">
                    Code
                    <input
                        name="code"
                        value={form.code}
                        onChange={handleChange}
                        placeholder="PRJ-2026-01"
                        required
                        className="mt-1 border border-gray-300 rounded px-3 py-2 font-normal"
                    />
                </label>
                <label className="flex flex-col text-sm font-semibold text-gray-700">
                    Department
                    <input
                        name="department"
                        value={form.department}
                        onChange={handleChange}
                        required
                        className="mt-1 border border-gray-300 rounded px-3 py-2 font-normal"
                    />
                </label>
                <label className="flex flex-col text-sm font-semibold text-gray-700">
                    Lead
                    <input
                        name="lead"
                        value={form.lead}
                        onChange={handleChange}
                        required
                        className="mt-1 border border-gray-300 rounded px-3 py-2 font-normal"
                    />
                </label>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                    {editingId ? "Update" : "Save"}
                </button>
                {editingId && (
                    <button type="button" onClick={resetForm} className="border border-gray-400 px-4 py-2 rounded">
                        Cancel
                    </button>
                )}
            </form>

            <Message text={message.text} ok={message.ok} />

            <form onSubmit={handleSearch} className="mt-6 flex flex-wrap items-end gap-3">
                <label className="flex flex-col text-sm font-semibold text-gray-700">
                    Search by department
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        required
                        className="mt-1 border border-gray-300 rounded px-3 py-2 font-normal"
                    />
                </label>
                <button type="submit" className="border border-gray-400 px-4 py-2 rounded">
                    Search
                </button>
                <button type="button" onClick={handleShowAll} className="border border-gray-400 px-4 py-2 rounded">
                    Show all
                </button>
            </form>

            {loading && <p className="mt-4">Loading...</p>}
            <Message text={error} ok={false} />

            {!loading && !error && projects.length === 0 && (
                <p className="mt-6 p-4 bg-white border border-gray-200 rounded text-gray-600">
                    No project found
                </p>
            )}

            {!loading && !error && projects.length > 0 && (
                <table className="mt-6 w-full bg-white border border-gray-200">
                    <thead className="bg-gray-100 text-left">
                        <tr>
                            <th className="p-3">Name</th>
                            <th className="p-3">Code</th>
                            <th className="p-3">Department</th>
                            <th className="p-3">Lead</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projects.map((p) => (
                            <tr key={p.id} className="border-t border-gray-200">
                                <td className="p-3">{p.name}</td>
                                <td className="p-3">{p.code}</td>
                                <td className="p-3">{p.department}</td>
                                <td className="p-3">{p.lead}</td>
                                <td className="p-3">
                                    <button
                                        onClick={() => handleEdit(p)}
                                        className="border border-gray-400 px-3 py-1 rounded text-sm"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(p)}
                                        className="ml-2 border border-red-400 text-red-700 px-3 py-1 rounded text-sm"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </section>
    );
}

export default ProjectPage;