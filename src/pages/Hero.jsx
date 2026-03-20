import portfolioData from '../data/portfolio'

function Hero() {
    const { name, role, intro, email, github } = portfolioData

    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-slate-900 to-slate-700 text-white px-6">
            <p className="text-blue-400 font-semibold tracking-widest uppercase text-sm mb-4">
                Welcome to my portfolio
            </p>
            <h1 className="text-6xl font-bold mb-4">{name}</h1>
            <h2 className="text-2xl text-slate-300 mb-6">{role}</h2>
            <p className="text-slate-400 max-w-md text-lg mb-10">{intro}</p>
            <div className="flex gap-4">


                <a href={`mailto:${email}`}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-semibold transition">
                    이메일 보내기
                </a>


                <a href={github}
                    target="_blank"
                    className="border border-slate-400 hover:border-white text-slate-300 hover:text-white px-6 py-3 rounded-full font-semibold transition">
                    GitHub
                </a>
            </div >
        </section >
    )
}

export default Hero