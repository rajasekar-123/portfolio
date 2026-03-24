import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="w-full pt-0">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
            >
              

                <div className="space-y-3">
                    

                    <p className="max-w-2xl text-[12px] lg:text-[13px] text-slate-500 leading-relaxed">
                        Hi, I'm <span className="text-slate-900 font-bold">Rajasekar</span>. I specialize in building high-performance 
                        <span className="text-slate-900 font-semibold"> Spring Boot</span> applications and 
                        <span className="text-indigo-600 font-bold"> Generative AI</span> integrations 
                        that transform complex business logic into seamless digital experiences.
                    </p>
                </div>

                <div className="pt-4 flex flex-wrap gap-3">
                    <motion.a
                        href="#projects"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-primary flex items-center gap-2"
                    >
                        Explore My Work
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </motion.a>

                    <motion.a
                        href="src\Resumes\Rajasekar_CV_02.pdf"
                        download
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-secondary"
                    >
                        Download Resume
                    </motion.a>
                </div>

                {/* Tech Stack Pills */}
              
            </motion.div>
        </section>
    );
}
