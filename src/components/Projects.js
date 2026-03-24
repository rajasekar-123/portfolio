import { motion } from "framer-motion";

const projects = [
    {
        title: "HRM System",
        tech: "Spring Boot + Angular",
        description: "Comprehensive HR Management System featuring employee tracking, payroll, and performance monitoring.",
        demo: "http://40.192.38.249/login",
        github: "https://github.com/rajasekar-123",
        color: "indigo"
    },
    {
        title: "Loan Management System",
        tech: "Java + Spring Boot + Angular 17",
        description: "End-to-end financial platform for loan processing, EMI tracking, and secure payments with RBAC.",
        demo: "www.jskfinance.com", // Placeholder or real demo link if available
        github: "https://github.com/rajasekar-123/Jskfinance.git",
        color: "emerald"
    },
    {
        title: "Inventory Forecasting",
        tech: "AI / GenAI Integration",
        description: "Advanced sales forecasting system utilizing Ollama for intelligent stock level predictions.",
        github: "https://github.com/rajasekar-123/Inventory-Management-System.git",
        color: "purple"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="space-y-6 pt-4">
            <div className="flex items-center gap-3">
                <div className="h-6 w-1 bg-indigo-600 rounded-full"></div>
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                     Featured Projects
                </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {projects.map((project, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="group glass-card p-5 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 flex flex-col justify-between"
                    >
                        <div className="space-y-3">
                            <div className="flex justify-between items-start">
                                <div className="space-y-1">
                                    <h4 className="text-[15px] font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                        {project.title}
                                    </h4>
                                    <p className="text-[11px] text-slate-400 font-semibold tracking-wide uppercase">
                                        {project.tech}
                                    </p>
                                </div>
                                <div className={`p-2 rounded-lg bg-${project.color}-50 text-${project.color}-500 group-hover:bg-${project.color}-500 group-hover:text-white transition-all`}>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                    </svg>
                                </div>
                            </div>

                            <p className="content-text text-slate-500 group-hover:text-slate-600">
                                {project.description}
                            </p>
                        </div>

                        <div className="pt-5 flex flex-wrap gap-4">
                            {project.demo && (
                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`inline-flex items-center gap-1.5 text-[10px] font-bold text-${project.color}-600 hover:text-${project.color}-700 uppercase tracking-widest group/btn`}
                                >
                                    Live Demo
                                    <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                                </a>
                            )}
                            {project.github && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest group/btn"
                                >
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                    </svg>
                                    Codebase
                                </a>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
