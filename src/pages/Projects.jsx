import portfolioData from '../data/portfolio'

function Projects() {
    const { projects } = portfolioData

    return (
        <section className="py-24 px-6 bg-slate-900">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-white mb-2">Projects</h2>
                <p className="text-slate-400 mb-10">직접 만들어본 프로젝트들이에요.</p>
                <div className="flex flex-col gap-6">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-blue-500 transition"
                        >
                            <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                            <p className="text-slate-400 mb-4">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-slate-700 text-blue-400 text-xs px-3 py-1 rounded-full"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>


                            <a href={project.github}
                                target="_blank"
                                className="text-blue-400 hover:text-blue-300 text-sm font-semibold transition">
                                GitHub 보기 →
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects