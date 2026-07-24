// export default function StatusDropdown({ status, onChange }) {
//     return (
//         <select
//             value={status}
//             onChange={(e) => onChange(e.target.value)}
//             className="text-xs font-semibold rounded-lg px-2 py-1.5 border border-stone-300 bg-white text-stone-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-700"
//         >
//             <option value="Pending">Pending</option>
//             <option value="Shortlisted">Shortlisted</option>
//             <option value="Rejected">Rejected</option>
//         </select>
//     );
// }
// export default function StatusDropdown({ status, onChange }) {
//     const STATUS_STYLES = {
//         Pending: "bg-amber-50 border-amber-400 text-amber-800",
//         Shortlisted: "bg-teal-50 border-teal-400 text-teal-800",
//         Rejected: "bg-rose-50 border-rose-400 text-rose-800",
//     };

//     return (
//         <select
//             value={status}
//             onChange={(e) => onChange(e.target.value)}
//             className={`text-xs font-semibold rounded-lg px-2 py-1.5 border cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-700 ${STATUS_STYLES[status]}`}
//         >
//             <option value="Pending">Pending</option>
//             <option value="Shortlisted">Shortlisted</option>
//             <option value="Rejected">Rejected</option>
//         </select>
//     );
// }

// const STATUS_STYLES = {
//     Pending: "bg-amber-50 border-amber-400 text-amber-800",
//     Shortlisted: "bg-teal-50 border-teal-400 text-teal-800",
//     Rejected: "bg-rose-50 border-rose-400 text-rose-800",
// };

// export default function StatusDropdown({ status, onChange }) {
//     return (
//         <select
//             value={status}
//             onChange={(e) => onChange(e.target.value)}
//             className={`appearance-none text-xs font-semibold rounded-lg px-2 py-1.5 border cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-700 ${STATUS_STYLES[status]}`}
//         >
//             <option value="Pending">Pending</option>
//             <option value="Shortlisted">Shortlisted</option>
//             <option value="Rejected">Rejected</option>
//         </select>
//     );
// }

const STATUS_STYLES = {
    Pending: { backgroundColor: "#fffbeb", borderColor: "#fbbf24", color: "#92400e" },
    Shortlisted: { backgroundColor: "#f0fdfa", borderColor: "#2dd4bf", color: "#115e59" },
    Rejected: { backgroundColor: "#fff1f2", borderColor: "#fb7185", color: "#9f1239" },
};

export default function StatusDropdown({ status, onChange }) {
    return (
        <select
            value={status}
            onChange={(e) => onChange(e.target.value)}
            style={{ ...STATUS_STYLES[status], borderWidth: "1px", borderStyle: "solid" }}
            className="text-xs font-semibold rounded-lg pl-2 pr-1 py-1.5 cursor-pointer focus:outline-none"
        >
            <option value="Pending">Pending</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Rejected">Rejected</option>
        </select>
    );
}