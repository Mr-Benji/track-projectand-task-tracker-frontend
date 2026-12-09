import { useEffect, useState } from "react";
import { readError } from "../api/api";
import { createSkill, deleteSkill, getAllSkills, updateSkill } from "../services/skillService";
import Message from "../components/Message";

const emptyForm = { name: "" };

function SkillPage() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState({ text: "", ok: true });
  const [editingId, setEditingId] = useState(null);

  const loadSkills = async () => {
    try {
      const res = await getAllSkills();
      setSkills(res.data);
      setError("");
    } catch (err) {
      setError(readError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkills();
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
      const res = editingId ? await updateSkill(editingId, form) : await createSkill(form);
      setMessage({ text: res.data, ok: true });
      resetForm();
      loadSkills();
    } catch (err) {
      setMessage({ text: readError(err), ok: false });
    }
  };

  const handleEdit = (skill) => {
    setForm({ name: skill.name });
    setEditingId(skill.id);
  };

  const handleDelete = async (skill) => {
    if (!window.confirm("Delete the skill " + skill.name + "?")) return;
    try {
        const res = await deleteSkill(skill.id);
        setMessage({ text: res.data, ok: true });
        if (editingId === skill.id) resetForm();
        loadSkills();
    } catch (err) {
        setMessage({ text: readError(err), ok: false });
    }
  };

  return (
    <section>
      <h2 className="text-2xl font-bold">Skills</h2>

      <form
        onSubmit={handleSubmit}
        className="mt-6 flex items-end gap-3 bg-white p-4 border border-gray-200 rounded"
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

      {loading && <p className="mt-4">Loading...</p>}
      <Message text={error} ok={false} />

      {!loading && !error && (
        <table className="mt-6 w-full bg-white border border-gray-200">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((s) => (
              <tr key={s.id} className="border-t border-gray-200">
                <td className="p-3">{s.name}</td>
                <td className="p-3">
                  <button
                    onClick={() => handleEdit(s)}
                    className="border border-gray-400 px-3 py-1 rounded text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s)}
                    className="ml-2 border border-red-400 text-red-400 text-red-700 px-3 py-1 rounded text-sm"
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

export default SkillPage;