import { motion } from 'framer-motion';

const About = () => {
    return (
        <section className="py-20 bg-slate-900 min-h-screen flex items-center">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="w-full md:w-1/2 flex justify-center"
                    >
                        <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20 border-2 border-slate-700 group">
                            <img
                                src="/about.jpeg"
                                alt="Abhishek Negi"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-slate-800');
                                    e.target.parentElement.innerHTML += '<span class="text-slate-500 font-medium">Add about.jpeg</span>';
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                    </motion.div>

                    {/* Content Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="w-full md:w-1/2"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            About <span className="text-blue-400">Me</span>
                        </h2>

                        <div className="space-y-6 text-slate-300 leading-relaxed text-lg">
                            <p>
                                Hello! I'm <span className="text-white font-semibold">Abhishek Negi</span>, a passionate Full Stack Developer based in India. I enjoy creating things that live on the internet, whether that be websites, applications, or anything in between.
                            </p>

                            <p>
                                My journey in web development started with a curiosity about how things work on the internet, which quickly turned into a passion for coding. Fast forward to today, I've had the privilege of working on various projects, from <span className="text-blue-400">AI-driven tools</span> to <span className="text-blue-400">real-time attendance systems</span>.
                            </p>

                            <p>
                                I specialize in the <span className="text-white font-semibold">MERN stack</span> (MongoDB, Express, React, Node.js) and have a keen eye for design, ensuring that every project I build is not only functional but also visually appealing and user-friendly.
                            </p>

                            <div className="pt-4">
                                <h3 className="text-xl font-bold text-white mb-4">Education</h3>
                                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                                    <h4 className="text-lg font-semibold text-white">Bachelor of Technology (B.Tech)</h4>
                                    <p className="text-slate-400">Graphic Era Hill University</p>
                                    <p className="text-sm text-slate-500 mt-1">Computer Science & Engineering</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
