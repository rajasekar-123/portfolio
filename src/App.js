import Profile from "./components/Profile";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] font-inter text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">

      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-100/40 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-100/30 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-[1440px] mx-auto min-h-screen flex flex-col lg:flex-row relative">

        {/* Sidebar */}
        <aside className="w-full lg:w-[320px] 2xl:w-[360px] p-6 lg:p-8 space-y-8 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto bg-white/40 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-0 border-b lg:border-b-0 lg:border-r border-slate-200/60">
          <Profile />
          <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          <Education />
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-6 pt-4 lg:pt-6 pb-8 lg:px-10 lg:pb-10 2xl:px-12 2xl:pb-12 space-y-8">
          <Hero />
          
          <div className="space-y-12">
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-10 xl:gap-12 items-start">
              <div className="xl:col-span-2">
                <Skills />
              </div>
              <div className="xl:col-span-3">
                <Experience />
              </div>
            </div>
            
            <Projects />
          </div>

          {/* Footer */}
          <footer className="pt-20 pb-8 text-center border-t border-slate-100">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              © {new Date().getFullYear()} D. Rajasekar • Built with React & Framer Motion
            </p>
          </footer>
        </main>

      </div>
    </div>
  );
}

export default App;