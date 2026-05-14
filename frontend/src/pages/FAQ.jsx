const FAQS = [
    { q: "How long do I have access to a course?", a: "Once enrolled, you have lifetime access to the course content and all future updates." },
    { q: "Is there a certificate upon completion?", a: "Yes, once you complete 100% of the lessons, a verified certificate is automatically generated." },
    { q: "Can I get a refund?", a: "We offer a 30-day money-back guarantee for all our courses if you are not satisfied." },
];

const FAQ = () => {
    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-12 text-center">Frequently Asked Questions</h1>
            <div className="space-y-6">
                {FAQS.map((faq, i) => (
                    <div key={i} className="glass p-6 rounded-2xl">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{faq.q}</h3>
                        <p className="text-slate-600 dark:text-slate-400">{faq.a}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;
