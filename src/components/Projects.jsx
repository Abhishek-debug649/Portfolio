import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
    {
        title: "QuickRoll Attendance System",
        description: "Developed and deployed a full stack attendance system named QuickRoll using the MERN stack (MongoDB, Express.js, React, Node.js) integrated with WebSockets for real-time updates.",
        tags: ["React", "Node.js", "MongoDB", "Express", "Redux"],
        link: "https://app.quickrollattendance.live/",
        color: "bg-indigo-500",
        image: "/quickroll.jpeg"
    },
    {
        title: "DigiToken",
        description: "Developed a QR-based entry validation system for the B.Tech farewell event. Generated unique QR codes for each student, allowing one-time scans to ensure proxy-free and smooth entry.",
        tags: ["React", "Firebase", "Styled Components", "React DnD"],
        link: "https://gehu-digitoken.vercel.app/",
        color: "bg-emerald-500",
        image: "/digi.jpeg"
    },
    {
        title: "Hack-O-Holic 3.O",
        description: "Created a complete event management website for Codev Club's hackathon. Included event info, team registration, live updates, and a responsive design for a professional user experience.",
        tags: ["React", "Framer Motion", "Styled Components"],
        link: "https://github.com/Abhishek-debug649/hack-O-holic",
        color: "bg-pink-500",
        image: "/hack.jpeg"
    },
    {
        title: "Talk-2-DBMS",
        description: "An AI-driven tool to learn DBMS, converting natural language to SQL queries. Simulates concepts like atomicity and the 5 pillars. Built using Hugging Face, Streamlit, and Python.",
        tags: ["Python", "Streamlit", "Hugging Face", "AI/ML"],
        link: "https://github.com/Abhishek-debug649/Talk2DBMS",
        color: "bg-orange-500",
        image: "/dbms.jpeg"
    },
    {
        title: "Spotify Clone",
        description: "Developed a frontend clone of the Spotify web player using HTML, CSS, and JavaScript. Focused on replicating the layout, design, and responsive behavior of the original interface.",
        tags: ["HTML", "CSS", "JavaScript", "React Native", "Redux"],
        link: "https://github.com/AbhishekNgi/Spotify---Clone",
        color: "bg-green-500",
        image: "/spotify.jpeg"
    }
];

const Projects = () => {
    return (
        <section className="py-20 bg-slate-900 min-h-screen">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold text-white mb-4"
                    >
                        Featured <span className="text-blue-400">Projects</span>
                    </motion.h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        A collection of projects that demonstrate my technical skills and problem-solving abilities.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-slate-800 rounded-xl overflow-hidden shadow-xl border border-slate-700 flex flex-col group relative"
                        >
                            {/* Image Container with Hover Overlay */}
                            <div className={`h-48 ${project.color} relative overflow-hidden`}>
                                {project.image ? (
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.parentElement.classList.add('flex', 'items-center', 'justify-center');
                                        }}
                                    />
                                ) : null}

                                <div className={`absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors ${project.image ? 'hidden' : 'block'}`}></div>
                                <div className={`absolute inset-0 flex items-center justify-center text-white/90 font-bold text-xl ${project.image ? 'opacity-0 hover:opacity-0 hidden' : ''}`}>
                                    {project.title}
                                </div>

                                {/* Hover Overlay - Link */}
                                <div className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-blue-500"
                                    >
                                        View Project <ExternalLink size={18} />
                                    </a>
                                </div>
                            </div>

                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-white mb-3">
                                    {project.title}
                                </h3>
                                <p className="text-slate-400 mb-6 text-sm leading-relaxed flex-grow">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="text-xs px-3 py-1 rounded-full bg-slate-900/50 text-blue-300 border border-slate-700/50">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
