import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900 pt-20">
            {/* Background Gradients */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />

            <div className="container mx-auto px-6 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl"
                >
                    <span className="text-blue-400 font-medium text-lg mb-4 block">
                        Hello, I'm
                    </span>

                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                        Abhishek <span className="text-blue-400">Negi</span>
                    </h1>

                    <h2 className="text-3xl md:text-5xl font-bold text-slate-300 mb-8">
                        Full Stack Developer
                    </h2>

                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
                        I build exceptional and accessible digital experiences for the web.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <Link
                            to="/projects"
                            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all flex items-center gap-2 shadow-lg shadow-blue-500/25"
                        >
                            View My Work <ArrowRight size={20} />
                        </Link>
                        <Link
                            to="/contact"
                            className="px-8 py-4 bg-transparent border border-slate-600 hover:border-blue-400 text-white hover:text-blue-400 rounded-lg font-semibold transition-all"
                        >
                            Contact Me
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
