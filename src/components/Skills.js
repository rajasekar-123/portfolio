import { motion } from "framer-motion";

export default function Skills() {
    const skillGroups = [
        { name: "Programming", items: ["Java", "SQL", "JavaScript", "HTML", "CSS"] },
        { name: "Backend", items: ["Spring Boot", "REST APIs", "Hibernate", "Spring Data JPA","Spring Security", "Spring MVC"] },
        { name: "Frontend", items: ["Angular", "TypeScript", "React JS", "Bootstrap"] },
        { name: "AI / GenAI", items: ["Ollama", "AI Integration", "Chatbots"] },
        { name: "Cloud", items: ["AWS EC2", "AWS S3", "AWS RDS","Linux", "Git","GitHub Actions","Git Hub"] },
        { name: "Database", items: ["MySQL", "PostgreSQL"] }
    ];

    return (
        <section className="space-y-4">
            <div className="flex items-center gap-3">
                <div className="h-5 w-1 bg-indigo-600 rounded-full"></div>
                <h3 className="text-base font-bold text-slate-900 tracking-tight">
                    Skills
                </h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
                {skillGroups.map((group, gIndex) => (
                    <motion.div 
                        key={group.name}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: gIndex * 0.05 }}
                        className="flex flex-col gap-1.5 p-1.5 bg-white/40 border border-slate-100/50 rounded-xl"
                    >
                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                            {group.name}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {group.items.map((skill, sIndex) => (
                                <motion.span
                                    key={skill}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: (gIndex * 0.05) + (sIndex * 0.01) }}
                                    className="px-2 py-0.5 bg-white border border-slate-100 text-[10px] font-semibold text-slate-600 rounded-md shadow-xs hover:border-indigo-100 hover:text-indigo-600 transition-colors cursor-default"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}