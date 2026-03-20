import portfolioData from '../data/portfolio'

function Footer() {
    const { name, github, email } = portfolioData

    return (
        <footer className="bg-slate-900 border-t border-slate-700 py-10 px-6 text-center">
            <p className="text-white font-bold text-lg mb-2">{name}</p>
            <div className="flex justify-center gap-6 mb-6">


                <a href={`mailto:${email}`}
                    className="text-slate-400 hover:text-white text-sm transition">
                    이메일
                </a>


                <a href={github}
                    target="_blank"
                    className="text-slate-400 hover:text-white text-sm transition">
                    GitHub
                </a>
            </div>
            <p className="text-slate-600 text-xs">
                © {new Date().getFullYear()} {name}. All rights reserved.
            </p>
        </footer>
    )
}

export default Footer