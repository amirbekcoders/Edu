import { Search } from 'lucide-react';
import { useState } from 'react';

const COURSES = [
    { id: 1, title: 'Modern React Bootcamp', category: 'Web Development', price: '$49', img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop' },
    { id: 2, title: 'Advanced Node.js Mastery', category: 'Backend', price: '$59', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop' },
    { id: 3, title: 'UI/UX Design Principles', category: 'Design', price: '$39', img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600&auto=format&fit=crop' },
];

const Courses = () => {
    const [search, setSearch] = useState('');

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Explore Courses</h1>
                <div className="relative w-full md:w-96">
                    <input 
                        type="text" 
                        placeholder="Search courses..." 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm" 
                    />
                    <Search className="absolute left-4 top-3.5 text-slate-400" size={20} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {COURSES.map(course => (
                    <div key={course.id} className="glass rounded-3xl overflow-hidden group hover:shadow-2xl transition-all duration-300 border border-slate-200 dark:border-slate-700/50">
                        <div className="h-48 overflow-hidden relative">
                            <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary">
                                {course.category}
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{course.title}</h3>
                            <div className="flex justify-between items-center mt-6">
                                <span className="text-2xl font-black text-slate-900 dark:text-white">{course.price}</span>
                                <button className="px-6 py-2 bg-primary hover:bg-secondary text-white rounded-xl font-medium transition-colors">
                                    Enroll
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Courses;
