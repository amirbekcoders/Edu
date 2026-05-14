import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">Get In Touch</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="glass p-8 rounded-3xl">
                    <form className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Your Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-primary outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Your Email</label>
                            <input type="email" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-primary outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Message</label>
                            <textarea rows="4" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-primary outline-none"></textarea>
                        </div>
                        <button className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-secondary transition-colors">Send Message</button>
                    </form>
                </div>
                <div className="space-y-8">
                    <div className="flex items-center gap-4 glass p-6 rounded-2xl">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary"><Mail /></div>
                        <div>
                            <h4 className="font-bold text-slate-900 dark:text-white">Email Us</h4>
                            <p className="text-slate-600 dark:text-slate-400">support@eduplatform.com</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 glass p-6 rounded-2xl">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary"><Phone /></div>
                        <div>
                            <h4 className="font-bold text-slate-900 dark:text-white">Call Us</h4>
                            <p className="text-slate-600 dark:text-slate-400">+1 (555) 123-4567</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 glass p-6 rounded-2xl">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary"><MapPin /></div>
                        <div>
                            <h4 className="font-bold text-slate-900 dark:text-white">Visit Us</h4>
                            <p className="text-slate-600 dark:text-slate-400">123 Learning Street, Tech City</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
