
export default function Toast({ message }) {
    if (!message) return null;
    return (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-emerald-600 text-white text-sm font-medium px-5 py-3 rounded-full shadow-lg transition-opacity duration-300 whitespace-nowrap">
            {message}
        </div>
    );
}
