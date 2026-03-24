import { motion } from "framer-motion";

export default function Education() {
    return (
        <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-4 pt-2"
        >
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] opacity-80">
                Education
            </h3>

            <div className="space-y-4">
                <div className="space-y-1.5 relative pl-4 border-l border-slate-200">
                    <div className="absolute -left-[4.5px] top-1 w-2 h-2 rounded-full bg-slate-200" />
                    <h4 className="text-[12px] font-bold text-slate-800 leading-tight">
                        B.E. Electronics & Comm Engg
                    </h4>
                    <p className="text-[11px] text-slate-500 font-medium">Surya School of Engg & Tech</p>
                    <div className="inline-flex px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-md">
                        CGPA: 7.8
                    </div>
                </div>

                <div className="space-y-1.5 relative pl-4 border-l border-slate-200">
                    <div className="absolute -left-[4.5px] top-1 w-2 h-2 rounded-full bg-slate-200" />
                    <h4 className="text-[12px] font-bold text-slate-800 leading-tight">
                        HSC (XII) – April 2021
                    </h4>
                    <p className="text-[11px] text-slate-500 font-medium">Jawahar Matric Hr Sec School, Neyveli</p>
                    <div className="inline-flex px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-md">
                        Percentage: 79%
                    </div>
                </div>

                <div className="space-y-1.5 relative pl-4 border-l border-slate-200">
                    <div className="absolute -left-[4.5px] top-1 w-2 h-2 rounded-full bg-slate-200" />
                    <h4 className="text-[12px] font-bold text-slate-800 leading-tight">
                        SSLC (X) – April 2019
                    </h4>
                    <p className="text-[11px] text-slate-500 font-medium">Jawahar Matric Hr Sec School, Neyveli</p>
                    <div className="inline-flex px-2 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-md">
                        Percentage: 78%
                    </div>
                </div>
            </div>
        </motion.section>
    );
}