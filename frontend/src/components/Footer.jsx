const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">EduPlatform</h3>
                        <p className="text-sm">Empowering learners worldwide with cutting-edge educational technology and modern resources.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-white mb-4">Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/courses" className="hover:text-primary transition-colors">Courses</a></li>
                            <li><a href="/teachers" className="hover:text-primary transition-colors">Teachers</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-white mb-4">Support</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/faq" className="hover:text-primary transition-colors">FAQ</a></li>
                            <li><a href="/contact" className="hover:text-primary transition-colors">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-white mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-slate-800 mt-8 pt-8 text-sm text-center text-slate-500">
                    © {new Date().getFullYear()} EduPlatform. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
