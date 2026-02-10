const Footer = () => {
    return (
        <footer className="bg-slate-950 py-8 border-t border-slate-900">
            <div className="container mx-auto px-6 text-center">
                <p className="text-slate-500 mb-2">
                    Designed & Built by <span className="text-blue-400 font-medium">Abhishek Negi</span>
                </p>
                <p className="text-slate-600 text-sm">
                    © {new Date().getFullYear()} All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
