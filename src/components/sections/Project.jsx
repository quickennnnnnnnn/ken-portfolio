import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent text-center">
         {" "}
         Featured Projects
         </h2>
         
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounder-xl border border-white/10 hover:-translate-y-1 hover:border-green-500/30  hover:shadow-[0_2px_8px_rgba(59,130,246,0,2)] transition">
            <h3 className="text-xl font-bold mb-2"> Hapsad</h3>
            <p className="text-gray-400 mb-4">
              
            </p>
            <div className="flex flex-wrap gab-2 mb-4">  
              {["React", "Node.js", "TypeScript", "Python"].map((tech, key) => (
                <span
                        key={key}
                         className="bg-green/500/10 text-green-500 py-1 px-3 rounded-full text-sm hover:bg-green/500/20 
                                   hover:shadow-[0_2px_8px_rgba(59,130,2246,0,1)]transition all
                        
                        "
                   >
                    {tech}
                 </span> 
              ))}
            </div>

            <div className="flex justify-between items-center">
              <a
                href=" https://quickennnnnnnnn.github.io/sad//"
                className="text-blue-400 hover:text-blue-300 transition-colors my-4"
      >
               {" "}
               View Project →{" "}
             </a>
           </div>
          </div>
          <div className="p-6 rounder-xl border border-white/10 hover:-translate-y-1 hover:border-green-500/30  hover:shadow-[0_2px_8px_rgba(59,130,246,0,2)] transition">
            <h3 className="text-xl font-bold mb-2"> My Jumbotron</h3>
            <p className="text-gray-400 mb-4">
             
            </p>
            <div>
              {["React", "Node.js", "TypeScript", "Python"].map((tech, key) => (
                <span
                        key={key}
                         className="bg-green/500/10 text-green-500 py-1 px-3 rounded-full text-sm hover:bg-green/500/20 
                                   hover:shadow-[0_2px_8px_rgba(59,130,2246,0,1)]transition all
                        
                        "
                   >
                    {tech}
                 </span> 
              ))}
            </div>

            <div className="flex justify-between items-center">
              <a
                href=" https://quickennnnnnnnn.github.io/myjumbotron/"
                className="text-blue-400 hover:text-blue-300 transition-colors my-4"
      >
               {" "}
               View Project →{" "}
             </a>
           </div>
          </div>
          <div className="p-6 rounder-xl border border-white/10 hover:-translate-y-1 hover:border-green-500/30  hover:shadow-[0_2px_8px_rgba(59,130,246,0,2)] transition">
            <h3 className="text-xl font-bold mb-2">Story</h3>
            <p className="text-gray-400 mb-4">
             
            </p>
            <div>
              {["React", "Node.js", "TypeScript", "Python"].map((tech, key) => (
                <span
                        key={key}
                         className="bg-green/500/10 text-green-500 py-1 px-3 rounded-full text-sm hover:bg-green/500/20 
                                   hover:shadow-[0_2px_8px_rgba(59,130,2246,0,1)]transition all
                        
                        "
                   >
                    {tech}
                 </span> 
              ))}
            </div>

            <div className="flex justify-between items-center">
              <a
                href=" https://quickennnnnnnnn.github.io/turtle/"
                className="text-blue-400 hover:text-blue-300 transition-colors my-4"
      >
               {" "}
               View Project →{" "}
             </a>
           </div>
          </div>
          <div className="p-6 rounder-xl border border-white/10 hover:-translate-y-1 hover:border-green-500/30  hover:shadow-[0_2px_8px_rgba(59,130,246,0,2)] transition">
            <h3 className="text-xl font-bold mb-2"> Menu</h3>
            <p className="text-gray-400 mb-4">
              
            </p>
            <div>
              {["React", "Node.js", "TypeScript", "Python"].map((tech, key) => (
                <span
                        key={key}
                         className="bg-green/500/10 text-green-500 py-1 px-3 rounded-full text-sm hover:bg-green/500/20 
                                   hover:shadow-[0_2px_8px_rgba(59,130,2246,0,1)]transition all
                        
                        "
                   >
                    {tech}
                 </span> 
              ))}
            </div>

            <div className="flex justify-between items-center">
              <a
                href=" https://quickennnnnnnnn.github.io/main-menu/"
                className="text-blue-400 hover:text-blue-300 transition-colors my-4"
      >
               {" "}
               View Project →{" "}
             </a>
           </div>
          </div>
        </div>
      </div>
      </RevealOnScroll>
    </section>
  );
};