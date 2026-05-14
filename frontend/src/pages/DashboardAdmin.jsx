import { Users, BookOpen, Video, LogOut, Award } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const DashboardAdmin = () => {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <div className="flex h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-900 absolute top-16 left-0 w-full z-40">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col shadow-xl">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                    <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">AdminPanel</h2>
                </div>
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {[
                        { id: 'overview', icon: BookOpen, label: 'Overview' },
                        { id: 'users', icon: Users, label: 'Manage Users' },
                        { id: 'courses', icon: Video, label: 'Manage Courses' },
                        { id: 'certificates', icon: Award, label: 'Certificates' },
                    ].map(item => (
                        <button 
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === item.id ? 'bg-primary text-white shadow-md shadow-primary/20 hover:bg-secondary' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50'}`}
                        >
                            <item.icon size={20} /> {item.label}
                        </button>
                    ))}
                </nav>
                <div className="p-4 border-t border-slate-200 dark:border-slate-700">
                    <Link to="/" className="w-full flex items-center gap-3 px-4 py-3 text-red-500 font-medium hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors">
                        <LogOut size={20} /> Leave Panel
                    </Link>
                </div>
            </aside>

            {/* Active Content */}
            <main className="flex-1 overflow-y-auto p-8 text-slate-900 dark:text-white bg-slate-50/50 dark:bg-slate-900/50">
                <h1 className="text-3xl font-bold mb-8 capitalize">{activeTab.replace('-', ' ')}</h1>
                
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                        {[{ label: 'Total Students', val: '1,234' }, { label: 'Active Courses', val: '42' }, { label: 'Teachers', val: '15' }, { label: 'Certificates Issued', val: '890' }].map((stat, i) => (
                            <div key={i} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-shadow">
                                <p className="text-sm font-medium text-slate-500 mb-2">{stat.label}</p>
                                <p className="text-4xl font-black text-slate-800 dark:text-white">{stat.val}</p>
                            </div>
                        ))}
                    </div>
                )}

                {/* Additional tabs would be implemented as tables/forms here */}
                {activeTab !== 'overview' && (
                    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl p-8 flex flex-col items-center justify-center min-h-[400px]">
                        <BookOpen size={48} className="text-slate-300 dark:text-slate-600 mb-4" />
                        <h3 className="text-xl font-bold mb-2">Module Structure</h3>
                        <p className="text-slate-500 text-center max-w-md">The <strong>{activeTab}</strong> management interface goes here. It will include tables with pagination, search, and action menus.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default DashboardAdmin;
