import { motion } from "framer-motion";

export default function Experience() {
    return (
        <section className="space-y-4">
            <div className="flex items-center gap-3">
                <div className="h-5 w-1 bg-purple-600 rounded-full"></div>
                <h3 className="text-base font-bold text-slate-900 tracking-tight">
                    Experience
                </h3>
            </div>

            <div className="relative pl-6 border-l-2 border-slate-100 space-y-8">
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-3 relative"
                >
                    {/* Timeline Indicator */}
                    <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-white border-4 border-purple-500 shadow-sm" />
                    
                    <div className="flex flex-wrap justify-between items-start gap-2">
                        <div>
                            <h4 className="text-[14px] font-bold text-slate-900">Full Stack Intern</h4>
                            <p className="text-[12px] text-purple-600 font-bold">Seyasoft Technology</p>
                        </div>
                        <span className="px-2.5 py-1 bg-slate-100 text-[10px] font-bold text-slate-500 rounded-lg uppercase tracking-wider">
                            2025 – 26
                        </span>
                    </div>

                    <ul className="space-y-2">
                        {[
                            "Developed a full-stack HRM system using Java, Spring Boot, Angular, and MySQL to manage employees, attendance, and leave workflows.",
                            "Designed and implemented REST APIs for employee management, payroll processing, and attendance tracking.",
                            "Implemented AI-based leave recommendation system using Ollama LLM to assist in decision-making.",
                            "Designed and optimized database schema using Spring Data JPA and Hibernate.",
                            "Deployed application on AWS EC2 for real-time access."
                        ].map((item, i) => (
                            <li key={i} className="flex gap-3 text-[12px] text-slate-500 leading-relaxed">
                                <span className="text-purple-400 mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-purple-400" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="space-y-3 relative"
                >
                    {/* Timeline Indicator */}
                    <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-white border-4 border-indigo-500 shadow-sm" />
                    
                    <div className="flex flex-wrap justify-between items-start gap-2">
                        <div>
                            <h4 className="text-[14px] font-bold text-slate-900">Freelance Project</h4>
                            <p className="text-[12px] text-indigo-600 font-bold">JSK Financial - Loan Management System</p>
                        </div>
                        <span className="px-2.5 py-1 bg-slate-100 text-[10px] font-bold text-slate-500 rounded-lg uppercase tracking-wider">
                            Personal / Client
                        </span>
                    </div>

                    <ul className="space-y-2">
                        {[
                            "Developed a full-stack Loan Management System using Java, Spring Boot, Angular 17, and MySQL for managing loans, EMI tracking, and payments.",
                            "Designed and implemented secure REST APIs for loan processing, EMI calculation, and payment history.",
                            "Integrated JWT-based authentication and role-based access control (RBAC) for admin and user modules.",
                            "Deployed backend on AWS EC2, database on AWS RDS, and frontend using AWS S3 (static hosting)."
                        ].map((item, i) => (
                            <li key={i} className="flex gap-3 text-[12px] text-slate-500 leading-relaxed">
                                <span className="text-indigo-400 mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-400" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>
        </section>
    );
}