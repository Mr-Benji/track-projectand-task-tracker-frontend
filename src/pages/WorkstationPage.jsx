import { useEffect, useState } from "react";
import { readError } from "../api/api";
import {
  createWorkstation,
  deleteWorkstation,
  getAllWorkstations,
  getFreeWorkstations,
  updateWorkstation,
} from "../services/workstationService";
import Message from "../components/Message";

const emptyForm = { stationNumber: "", name: "" };

function WorkstationPage() {
  const [workstations, setWorkstations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState({ text: "", ok: true });
  const [editingId, setEditingId] = useState(null);
  const [view, setView] = useState("all");

  const loadWorkstations = async () => {
    try {
      const res = view === "free" ? await getFreeWorkstations() : await getAllWorkstations();
      setWorkstations(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWorkstations();
  }, [view]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { stationNumber: Number(form.stationNumber), name: form.name };
    try {
      const res = editingId ? await updateWorkstation(editingId, data) : await createWorkstation(data);
      setMessage({ text: res.data, ok: true });
      resetForm();
      loadWorkstations();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  const handleEdit = (workstation) => {
    setForm({ stationNumber: workstation.stationNumber, name: workstation.name });
    setEditingId(workstation.id);
  };

  const handleDelete = async (workstation) => {
    if (!window.confirm("Delete workstation " + workstation.stationNumber + "?")) return;
    try {
      const res = await deleteWorkstation(workstation.id);
      setMessage({ text: res.data, ok: true });
      if (editingId === workstation.id) resetForm();
      loadWorkstations();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  return (
    <section>
      <h2 className="text-2xl font-bold">Workstations</h2>

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex items-end gap-3 bg-white p-4 border border-gray-200 rounded"
      >
        <label className="flex flex-col text-sm font-semibold text-gray-700">
          Station number
          <input
            type="number"
            name="stationNumber"
            value={form.stationNumber}
            onChange={handleChange}
            required
            className="mt-1 border border-gray-300 rounded px-3 py-2 font-normal"
          />
        </label>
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

      <div className="mt-6 flex gap-2">
        <button
          onClick={() => setView("all")}
          className={view === "all" ? "bg-gray-800 text-white px-4 py-2 rounded" : "border border-gray-400 px-4 py-2 rounded"}
        >
          All workstations
        </button>
        <button
          onClick={() => setView("free")}
          className={view === "free" ? "bg-gray-800 text-white px-4 py-2 rounded" : "border border-gray-400 px-4 py-2 rounded"}
        >
          Free workstations
        </button>
      </div>

      {loading && <p className="mt-4">Loading...</p>}
      <Message text={error} ok={false} />

      {!loading && !error && (
        <table className="mt-4 w-full bg-white border border-gray-200">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Station number</th>
              <th className="p-3">Name</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {workstations.map((w) => (
              <tr key={w.id} className="border-t border-gray-200">
                <td className="p-3">{w.stationNumber}</td>
                <td className="p-3">{w.name}</td>
                <td className="p-3">
                  <button
                    onClick={() => handleEdit(w)}
                    className="border border-gray-400 px-3 py-1 rounded text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(w)}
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

export default WorkstationPage;