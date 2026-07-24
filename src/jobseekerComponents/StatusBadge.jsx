const STATUS_STYLES = {
    Applied: "bg-amber-100 text-amber-800",
    Shortlisted: "bg-teal-100 text-teal-800",
    Rejected: "bg-rose-100 text-rose-800",
};

export default function StatusBadge({ status }) {
    return (
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLES[status]}`}>
            {status}
        </span>
    );
}
