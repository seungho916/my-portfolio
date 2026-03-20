import portfolioData from '../data/portfolio'
import templateCode from '../data/templateCode'

function Template() {
    const { template } = portfolioData

    const handleDownload = () => {
        const blob = new Blob([templateCode], { type: 'text/html' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'portfolio-template.html'
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <section className="py-24 px-6 bg-slate-800">
            <div className="max-w-3xl mx-auto text-center">
                <p className="text-blue-400 font-semibold tracking-widest uppercase text-sm mb-4">
                    Free Template
                </p>
                <h2 className="text-3xl font-bold text-white mb-4">
                    이 템플릿이 마음에 드셨나요?
                </h2>
                <p className="text-slate-400 max-w-md mx-auto mb-4">
                    {template.description}
                </p>
                <p className="text-slate-500 text-sm mb-10">
                    {template.version} · {template.license} License
                </p>
                <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 mb-8">
                    <div className="flex justify-around text-center">
                        <div>
                            <p className="text-2xl font-bold text-white">HTML</p>
                            <p className="text-slate-400 text-sm">단일 파일</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">MIT</p>
                            <p className="text-slate-400 text-sm">자유 사용</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-white">100%</p>
                            <p className="text-slate-400 text-sm">커스터마이즈 가능</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={handleDownload}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg transition"
                >
                    무료 다운로드
                </button>
            </div>
        </section>
    )
}

export default Template