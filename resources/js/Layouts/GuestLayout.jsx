export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-gradient-to-r from-purple-700 to-violet-800 flex flex-col items-center justify-center px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
                {children}
            </div>
        </div>
    );
}
