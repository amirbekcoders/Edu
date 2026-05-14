// Used for displaying public certificates or generic page
const Certificates = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">Verify Certificates</h1>
            <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
                Enter the unique certificate ID to verify its authenticity.
            </p>
            <div className="flex max-w-md mx-auto gap-2">
                <input type="text" placeholder="e.g. CERT-12345" className="flex-grow px-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-primary" />
                <button className="px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-secondary">Verify</button>
            </div>
        </div>
    );
};

export default Certificates;
