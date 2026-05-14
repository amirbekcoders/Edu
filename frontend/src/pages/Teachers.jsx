const TEACHERS = [
    { id: 1, name: 'Sarah Drasner', role: 'Frontend Engineer', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&fit=crop' },
    { id: 2, name: 'Kent C. Dodds', role: 'Full Stack Dev', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&fit=crop' },
    { id: 3, name: 'Dan Abramov', role: 'React Core', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&fit=crop' },
];

const Teachers = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">Meet Our Expert Teachers</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {TEACHERS.map(teacher => (
                    <div key={teacher.id} className="glass rounded-3xl p-6 text-center transform transition-transform hover:-translate-y-2">
                        <img src={teacher.img} alt={teacher.name} className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-white shadow-lg" />
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{teacher.name}</h3>
                        <p className="text-primary font-medium">{teacher.role}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Teachers;
