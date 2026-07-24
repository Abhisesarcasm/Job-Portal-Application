import { useState, useEffect } from "react";
import { X } from "lucide-react";

const EMPTY_FORM = { title: "", company: "", location: "", salary: "", type: "Full-time", description: "" };

export default function JobForm({ job, onClose, onSubmit }) {
    const [form, setForm] = useState(EMPTY_FORM);
    const [error, setError] = useState("");

    useEffect(() => {
        setForm(job ? { ...job } : EMPTY_FORM);
        setError("");
    }, [job]);

    if (job === undefined) return null;

    const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.title.trim() || !form.company.trim() || !form.location.trim() || !form.salary.trim()) {
            setError("Please fill in title, company, location, and salary.");
            return;
        }
        onSubmit(form);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4">
            <div className="bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-bold text-stone-900" style={{ fontFamily: "'Sora', sans-serif" }}>
                        {job?.id ? "Edit Job" : "Post a New Job"}
                    </h3>
                    <button onClick={onClose} className="text-stone-400 hover:text-stone-600 cursor-pointer">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {error && (
                    <p className="mb-3 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">{error}</p>
                )}

                <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                        placeholder="Job title"
                        value={form.title}
                        onChange={handleChange("title")}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <input
                        placeholder="Company"
                        value={form.company}
                        onChange={handleChange("company")}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <input
                        placeholder="Location"
                        value={form.location}
                        onChange={handleChange("location")}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <input
                        placeholder="Salary (e.g. ₹6–9 LPA)"
                        value={form.salary}
                        onChange={handleChange("salary")}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <select
                        value={form.type}
                        onChange={handleChange("type")}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    >
                        <option>Full-time</option>
                        <option>Part-time</option>
                        <option>Contract</option>
                    </select>
                    <textarea
                        placeholder="Job description"
                        value={form.description}
                        onChange={handleChange("description")}
                        rows={3}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <button
                        type="submit"
                        className="w-full bg-indigo-900 hover:bg-indigo-950 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors duration-200 cursor-pointer"
                    >
                        {job?.id ? "Save Changes" : "Post Job"}
                    </button>
                </form>
            </div>
        </div>
    );
}