import portfolioData from '../data/portfolio'

function Skills() {
    const { skills } = portfolioData

    return (
        <section className="py-24 px-6 bg-slate-800">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-white mb-2">Skills</h2>
                <p className="text-slate-400 mb-10">제가 사용할 수 있는 기술 스택이에요.</p>
                <div className="flex flex-wrap gap-3">
                    {skills.map((skill) => (
                        <span
                            key={skill}
                            className="bg-slate-700 text-blue-400 border border-slate-600 px-5 py-2 rounded-full font-semibold text-sm"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills