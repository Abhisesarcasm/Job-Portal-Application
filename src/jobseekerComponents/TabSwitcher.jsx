
export default function TabSwitcher({ active, onChange }) {
    return (
        <div className="relative inline-flex bg-stone-200/70 rounded-full p-1 w-full sm:w-auto">
            <div
                className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] sm:w-44 rounded-full bg-indigo-900 shadow-sm transition-transform duration-500 ease-out ${active === "applications" ? "translate-x-full sm:translate-x-44" : "translate-x-0"
                    }`}
            />
            <button
                onClick={() => onChange("browse")}
                className={`relative z-10 flex-1 sm:w-44 whitespace-nowrap px-4 py-2 text-sm cursor-pointer font-semibold rounded-full transition-colors duration-500 ${active === "browse" ? "text-white" : "text-stone-500"
                    }`}
            >
                Browse Jobs
            </button>
            <button
                onClick={() => onChange("applications")}
                className={`relative z-10 flex-1 sm:w-44 whitespace-nowrap px-4 py-2 text-sm cursor-pointer font-semibold rounded-full transition-colors duration-500 ${active === "applications" ? "text-white" : "text-stone-500"
                    }`}
            >
                My Applications
            </button>
        </div>
    );
}
