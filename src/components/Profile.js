import { motion } from "framer-motion";

export default function Profile() {
    return (
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6"
        >

            <div className="space-y-1">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 leading-tight">D. Rajasekar</h2>
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                    <p className="text-[11px] text-indigo-600 font-bold tracking-widest uppercase">
                       Software Engineer
                    </p>
                </div>
            </div>

            <div className="w-full space-y-2.5">
                <a 
                    href="mailto:rajasekar18rajasekar@gmail.com"
                    className="flex items-center gap-3 p-2.5 bg-white/50 hover:bg-white rounded-xl border border-slate-100 hover:border-indigo-100 shadow-sm transition-all group"
                >
                    <div className="p-1.5 bg-slate-50 group-hover:bg-indigo-50 rounded-lg transition-colors">
                        <svg className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <p className="text-[11px] font-medium text-slate-600 truncate">rajasekar18rajasekar@gmail.com</p>
                </a>
                
                <a 
                    href="https://wa.me/9585594009"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-2.5 bg-emerald-50/50 hover:bg-emerald-50 rounded-xl border border-emerald-100 hover:border-emerald-200 shadow-sm transition-all group"
                >
                    <div className="p-1.5 bg-white group-hover:bg-white rounded-lg transition-colors shadow-sm">
                        <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                    </div>
                    <p className="text-[11px] font-bold text-emerald-700">9585594009</p>
                </a>
            </div>

            <div className="w-full flex gap-2">
                <motion.a
                    href="https://github.com/rajasekar-123"
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -2 }}
                    className="flex-1 py-2.5 bg-slate-900 border border-slate-800 text-white text-[11px] font-bold rounded-xl text-center hover:bg-slate-800 transition-all shadow-md shadow-slate-200"
                >
                    GitHub
                </motion.a>
                <motion.a
                    href="https://www.linkedin.com/in/rajasekar-d-03b9a6270/"
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -2 }}
                    className="flex-1 py-2.5 bg-white border border-slate-200 text-slate-900 text-[11px] font-bold rounded-xl text-center hover:bg-slate-50 transition-all"
                >
                    LinkedIn
                </motion.a>
            </div>

        </motion.div>
    );
}
