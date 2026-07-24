export default function StatCard({ label, value, icon: Icon }) {
    return (
        <div className="bg-white border border-stone-200 rounded-xl p-5 flex items-center gap-4">
            <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center">
                <Icon className="h-5 w-5 text-indigo-900" />
            </div>
            <div>
                <p className="text-2xl font-bold text-stone-900">{value}</p>
                <p className="text-sm text-stone-500">{label}</p>
            </div>
        </div>
    );
}