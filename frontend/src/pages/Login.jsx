import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';

const Login = () => {
    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
            </div>

            <div className="glass w-full max-w-md p-8 rounded-3xl relative z-10">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">Welcome Back</h2>
                    <p className="text-slate-600 dark:text-slate-400">Login to continue your learning journey</p>
                </div>

                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                        <div className="relative">
                            <input 
                                type="email" 
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary outline-none transition-all"
                                placeholder="you@example.com"
                            />
                            <Mail className="absolute left-4 top-3.5 text-slate-400" size={20} />
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
                            <a href="#" className="text-sm font-medium text-primary hover:text-secondary">Forgot password?</a>
                        </div>
                        <div className="relative">
                            <input 
                                type="password" 
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-primary outline-none transition-all"
                                placeholder="••••••••"
                            />
                            <Lock className="absolute left-4 top-3.5 text-slate-400" size={20} />
                        </div>
                    </div>

                    <button className="w-full py-3 bg-primary hover:bg-secondary text-white rounded-xl font-bold flex justify-center items-center gap-2 transition-all shadow-lg shadow-primary/30 transform hover:-translate-y-1">
                        Sign In <ArrowRight size={20} />
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
                    Don't have an account?{' '}
                    <Link to="/register" className="font-bold text-primary hover:text-secondary">Sign up for free</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
