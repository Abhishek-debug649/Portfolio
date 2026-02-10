import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <section className="pt-32 pb-20 bg-slate-950 min-h-screen flex flex-col justify-center">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-white mb-4"
                    >
                        Get In <span className="text-blue-400">Touch</span>
                    </motion.h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Feel free to reach out for collaborations or just a friendly hello!
                    </p>
                </div>

                <div className="flex flex-col items-center gap-8 max-w-4xl mx-auto">
                    {/* Contact Info Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                        <a
                            href="mailto:aabhinegi05@gmail.com"
                            className="contents"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="p-8 bg-slate-900 rounded-2xl border border-slate-800 flex flex-col items-center text-center hover:border-blue-500/50 transition-colors cursor-pointer group"
                            >
                                <div className="p-4 bg-slate-800 rounded-full text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                                    <Mail size={32} />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">Email</h3>
                                <p className="text-slate-400 break-all">aabhinegi05@gmail.com</p>
                            </motion.div>
                        </a>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="p-8 bg-slate-900 rounded-2xl border border-slate-800 flex flex-col items-center text-center hover:border-blue-500/50 transition-colors"
                        >
                            <div className="p-4 bg-slate-800 rounded-full text-blue-400 mb-6">
                                <Phone size={32} />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">Phone</h3>
                            <p className="text-slate-400">8298052916</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="p-8 bg-slate-900 rounded-2xl border border-slate-800 flex flex-col items-center text-center hover:border-blue-500/50 transition-colors"
                        >
                            <div className="p-4 bg-slate-800 rounded-full text-blue-400 mb-6">
                                <MapPin size={32} />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">Location</h3>
                            <p className="text-slate-400">Dehradun, Uttarakhand, India</p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
