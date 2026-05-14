import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, BookOpen, User } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 glass top-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <BookOpen className="text-primary w-8 h-8" />
                            <span className="font-bold text-xl tracking-tight text-primary">EduPlatform</span>
                        </Link>
                    </div>
                    
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/courses" className="font-medium hover:text-primary transition-colors">Courses</Link>
                        <Link to="/teachers" className="font-medium hover:text-primary transition-colors">Teachers</Link>
                        <ThemeToggle />
                        <Link to="/login" className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full font-medium shadow-md hover:bg-secondary transition-colors">
                            <User size={18} /> Login
                        </Link>
                    </div>

                    <div className="md:hidden flex items-center gap-4">
                        <ThemeToggle />
                        <button onClick={() => setIsOpen(!isOpen)} className="p-2">
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden glass border-t border-white/10">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
                        <Link to="/courses" className="block px-3 py-2 rounded-md hover:bg-white/20 dark:hover:bg-slate-700/50">Courses</Link>
                        <Link to="/teachers" className="block px-3 py-2 rounded-md hover:bg-white/20 dark:hover:bg-slate-700/50">Teachers</Link>
                        <Link to="/login" className="block px-3 py-2 text-primary font-medium">Login / Register</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
