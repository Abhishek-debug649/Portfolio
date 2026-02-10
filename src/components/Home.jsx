import Hero from './Hero';
import { motion } from 'framer-motion';
import { Code, Palette, Smartphone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    const skills = [
        "HTML", "CSS", "JavaScript", "React", "Node.js", "Git", "Python", "C++", "Java"
    ];

    const services = [
        {
            icon: <Palette size={32} />,
            title: "Web Design",
            description: "Creating beautiful, intuitive designs that provide excellent user experiences."
        },
        {
            icon: <Code size={32} />,
            title: "Web Development",
            description: "Building responsive websites with clean, efficient, and maintainable code."
        },
        {
            icon: <Smartphone size={32} />,
            title: "Responsive Design",
            description: "Ensuring your website looks and works perfectly on all devices and screen sizes."
        }
    ];

    const fadeInUp = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5 }
    };

    return (
        <div>
            <Hero />

            {/* Skills Section */}
            <section className="py-20 bg-slate-900">
                <div className="container mx-auto px-6">
                    <motion.div {...fadeInUp} className="text-center mb-16">
                        <span className="text-sm font-medium text-slate-400 tracking-wider uppercase mb-2 block">My Skills</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
                            Technologies <span className="text-blue-400">I Work With</span>
                        </h2>
                        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
                            {skills.map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="px-6 py-3 bg-slate-800 rounded-lg text-slate-300 font-medium border border-slate-700 hover:border-blue-500/50 hover:text-blue-400 transition-colors cursor-default"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-20 bg-slate-950">
                <div className="container mx-auto px-6">
                    <motion.div {...fadeInUp} className="text-center mb-16">
                        <span className="text-sm font-medium text-slate-400 tracking-wider uppercase mb-2 block">What I Do</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                            My <span className="text-blue-400">Services</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="p-8 bg-slate-900 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-colors group"
                            >
                                <div className="w-16 h-16 bg-slate-800 rounded-xl flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-br from-blue-600 to-purple-600">
                <div className="container mx-auto px-6 text-center">
                    <motion.div {...fadeInUp}>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            Let's Work Together
                        </h2>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
                            Have a project in mind? Let's discuss how I can help bring your ideas to life.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-full font-bold hover:bg-slate-100 transition-colors shadow-xl"
                        >
                            Contact Me <ArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
