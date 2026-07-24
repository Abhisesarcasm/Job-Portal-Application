import React, { useState } from "react";
import { X, Upload } from "lucide-react";

export default function ApplyModal({ job, onClose, onSubmit }) {
    const [form, setForm] = useState({ name: "", email: "", phone: "", resume: "", message: "" });
    const [error, setError] = useState("");

    if (!job) return null;

    const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

    const handleFile = (e) => setForm({ ...form, resume: e.target.files[0]?.name || "" });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
            setError("Please fill in name, email, and phone before submitting.");
            return;
        }
        setError("");
        onSubmit(job, form);
        setForm({ name: "", email: "", phone: "", resume: "", message: "" });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4">
            <div className="bg-white w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-start justify-between mb-1">
                    <h3 className="text-lg font-bold text-stone-900" style={{ fontFamily: "'Sora', sans-serif" }}>
                        Apply to {job.title}
                    </h3>
                    <button onClick={onClose} className="text-stone-400 hover:text-stone-600">
                        <X className="h-5 w-5" />
                    </button>
                </div>
                <p className="text-sm text-stone-500 mb-4">{job.company} · {job.location}</p>

                {error && (
                    <p className="mb-3 text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">{error}</p>
                )}

                <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                        placeholder="Full name"
                        value={form.name}
                        onChange={handleChange("name")}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange("email")}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <input
                        placeholder="Phone number"
                        value={form.phone}
                        onChange={handleChange("phone")}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <label className="flex items-center gap-2 border border-dashed border-stone-300 rounded-lg px-3 py-2 text-sm text-stone-500 cursor-pointer">
                        <Upload className="h-4 w-4" />
                        {form.resume || "Upload resume"}
                        <input type="file" onChange={handleFile} className="hidden" />
                    </label>
                    <textarea
                        placeholder="Short message (optional)"
                        value={form.message}
                        onChange={handleChange("message")}
                        rows={3}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <button
                        type="submit"
                        className="w-full bg-indigo-900 hover:bg-indigo-950 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors duration-200 cursor-pointer"
                    >
                        Submit Application
                    </button>
                </form>
            </div>
        </div>
    );
}
