import { BookOpen, User as UserIcon, Award, Settings } from 'lucide-react';
import { useState } from 'react';

const DashboardStudent = () => {
    const [activeTab, setActiveTab] = useState('courses');

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full md:w-64 flex-shrink-0">
                <div className="glass p-6 rounded-3xl sticky top-24">
                    <div className="text-center mb-8">
                        <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                            <UserIcon size={32} />
                        </div>
                        <h2 className="text-xl font-bold dark:text-white">John Doe</h2>
                        <p className="text-sm text-slate-500">Student</p>
                    </div>
                    
                    <nav className="space-y-2">
                        <button onClick={() => setActiveTab('courses')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${activeTab === 'courses' ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                            <BookOpen size={20} /> My Courses
                        </button>
                        <button onClick={() => setActiveTab('certificates')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${activeTab === 'certificates' ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                            <Award size={20} /> Certificates
                        </button>
                        <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${activeTab === 'settings' ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                            <Settings size={20} /> Settings
                        </button>
                    </nav>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow">
                <div className="glass rounded-3xl p-8 min-h-[600px]">
                    {activeTab === 'courses' && (
                        <div>
                            <h2 className="text-2xl font-bold dark:text-white mb-6">Enrolled Courses</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Mock Course Card */}
                                <div className="border border-slate-200 dark:border-slate-700 rounded-2xl p-4 flex gap-4 hover:shadow-lg transition-all dark:bg-slate-800/50">
                                    <div className="w-24 h-24 bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden flex-shrink-0">
                                        <img src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=150" alt="Course" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex flex-col justify-between flex-grow">
                                        <div>
                                            <h4 className="font-bold dark:text-white line-clamp-1">Modern React Bootcamp</h4>
                                            <p className="text-sm text-slate-500">Progress: 45%</p>
                                        </div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-2">
                                            <div className="bg-primary h-2 rounded-full" style={{ width: '45%' }}></div>
                                        </div>
                                        <button className="text-sm bg-primary/10 text-primary w-fit px-3 py-1 rounded-lg font-medium hover:bg-primary hover:text-white transition-colors">Continue</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'certificates' && (
                        <div>
                            <h2 className="text-2xl font-bold dark:text-white mb-6">My Certificates</h2>
                            <div className="text-center py-12">
                                <Award className="mx-auto text-slate-300 dark:text-slate-600 w-16 h-16 mb-4" />
                                <p className="text-slate-500">You haven't earned any certificates yet. Keep learning!</p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div>
                            <h2 className="text-2xl font-bold dark:text-white mb-6">Profile Settings</h2>
                            <form className="max-w-md space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 dark:text-slate-300">Name</label>
                                    <input type="text" defaultValue="John Doe" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 outline-none focus:ring-2 focus:ring-primary" />
                                </div>
                                <button className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-secondary transition-colors">Save Changes</button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DashboardStudent;
