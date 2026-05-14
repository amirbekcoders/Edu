import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Award, PlayCircle } from 'lucide-react';

const Home = () => {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-20 pb-32">
                <div className="absolute top-0 right-0 -m-32 w-96 h-96 bg-primary/10 dark:bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 -m-32 w-96 h-96 bg-accent/10 dark:bg-accent/20 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mt-16 lg:mt-24">
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8">
                            Knowledge for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Future</span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 leading-relaxed">
                            A modern educational platform offering premium courses and real-world skills. Learn, build, and grow with industry experts.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/courses" className="px-8 py-4 bg-primary hover:bg-secondary text-white rounded-full font-bold shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-1">
                                Explore Courses <ArrowRight size={20} />
                            </Link>
                            <Link to="/login" className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 hover:border-primary rounded-full font-bold shadow-sm transition-all flex items-center justify-center gap-2 transform hover:-translate-y-1">
                                <PlayCircle size={20} className="text-primary" /> Start Learning
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Stats */}
            <section className="py-20 bg-white dark:bg-slate-800/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: BookOpen, title: "100+ Courses", desc: "Top tier curriculum" },
                            { icon: Users, title: "50k Students", desc: "Global community" },
                            { icon: Award, title: "Expert Teachers", desc: "Learn from the best" }
                        ].map((stat, i) => (
                            <div key={i} className="glass p-8 rounded-3xl text-center group hover:scale-105 transition-transform duration-300">
                                <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                    <stat.icon size={32} className="text-primary group-hover:text-white" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">{stat.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400">{stat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
