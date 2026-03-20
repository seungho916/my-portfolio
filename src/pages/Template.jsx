import { useState } from 'react'
import templates from '../data/templates'

function Template() {
    const [form, setForm] = useState({
        name: '',
        role: '',
        intro: '',
        email: '',
        github: '',
        skills: '',
        projectTitle: '',
        projectDesc: '',
        projectGithub: '',
    })
    const [selectedId, setSelectedId] = useState(null)
    const [previewId, setPreviewId] = useState(null)

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    // 미리보기용 더미 데이터 (입력 안 했을 때도 미리보기 가능)
    const previewForm = {
        name: form.name || '홍길동',
        role: form.role || 'Frontend Developer',
        intro: form.intro || '안녕하세요! 저는 사용자 경험을 중요하게 생각하는 개발자입니다.',
        email: form.email || 'hello@email.com',
        github: form.github || 'https://github.com/yourname',
        skills: form.skills || 'React, JavaScript, HTML, CSS, Git',
        projectTitle: form.projectTitle || 'Portfolio Site',
        projectDesc: form.projectDesc || 'React와 Vite로 만든 개인 포트폴리오 사이트입니다.',
        projectGithub: form.projectGithub || 'https://github.com/yourname/portfolio',
    }

    const handleDownload = (id) => {
        const target = templates.find((t) => t.id === id)
        const html = target.generate(previewForm)
        const blob = new Blob([html], { type: 'text/html' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${previewForm.name}-${id}.html`
        a.click()
        URL.revokeObjectURL(url)
    }

    const getPreviewHtml = (id) => {
        const target = templates.find((t) => t.id === id)
        return target ? target.generate(previewForm) : ''
    }

    const inputClass = "w-full bg-slate-700 text-white border border-slate-600 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition"
    const labelClass = "text-slate-400 text-sm mb-1 block"

    return (
        <section className="py-24 px-6 bg-slate-800">
            <div className="max-w-2xl mx-auto">
                <p className="text-blue-400 font-semibold tracking-widest uppercase text-sm mb-4 text-center">
                    Free Template
                </p>
                <h2 className="text-3xl font-bold text-white mb-2 text-center">
                    나만의 템플릿 만들기
                </h2>
                <p className="text-slate-400 text-center mb-10">
                    정보를 입력하고 원하는 스타일을 미리보기 후 다운로드하세요.
                </p>

                {/* 입력 폼 */}
                <div className="flex flex-col gap-4 mb-12">
                    <div>
                        <label className={labelClass}>이름</label>
                        <input className={inputClass} name="name" placeholder="홍길동" onChange={handleChange} />
                    </div>
                    <div>
                        <label className={labelClass}>직함</label>
                        <input className={inputClass} name="role" placeholder="Frontend Developer" onChange={handleChange} />
                    </div>
                    <div>
                        <label className={labelClass}>자기소개</label>
                        <textarea className={inputClass} name="intro" placeholder="안녕하세요! 저는 ..." rows={3} onChange={handleChange} />
                    </div>
                    <div>
                        <label className={labelClass}>이메일</label>
                        <input className={inputClass} name="email" placeholder="your@email.com" onChange={handleChange} />
                    </div>
                    <div>
                        <label className={labelClass}>GitHub 주소</label>
                        <input className={inputClass} name="github" placeholder="https://github.com/yourname" onChange={handleChange} />
                    </div>
                    <div>
                        <label className={labelClass}>기술 스택 (쉼표로 구분)</label>
                        <input className={inputClass} name="skills" placeholder="React, JavaScript, CSS" onChange={handleChange} />
                    </div>
                    <div>
                        <label className={labelClass}>프로젝트 이름</label>
                        <input className={inputClass} name="projectTitle" placeholder="Todo List App" onChange={handleChange} />
                    </div>
                    <div>
                        <label className={labelClass}>프로젝트 설명</label>
                        <textarea className={inputClass} name="projectDesc" placeholder="프로젝트 설명을 입력해주세요." rows={2} onChange={handleChange} />
                    </div>
                    <div>
                        <label className={labelClass}>프로젝트 GitHub 주소</label>
                        <input className={inputClass} name="projectGithub" placeholder="https://github.com/yourname/project" onChange={handleChange} />
                    </div>
                </div>

                {/* 템플릿 선택 카드 */}
                <p className="text-white font-bold text-lg mb-4">템플릿 선택</p>
                <p className="text-slate-400 text-sm mb-6">카드를 클릭하면 미리보기를 확인할 수 있어요.</p>
                <div className="grid grid-cols-3 gap-3">
                    {templates.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => setPreviewId(t.id)}
                            className={`rounded-2xl p-4 text-left border transition ${selectedId === t.id
                                    ? 'border-blue-500 bg-slate-700'
                                    : 'border-slate-600 bg-slate-900 hover:border-slate-400'
                                }`}
                        >
                            <p className="text-2xl mb-2">{t.preview.split(' ')[0]}</p>
                            <p className="text-white font-bold text-sm">{t.name}</p>
                            <p className="text-slate-400 text-xs mt-1">{t.description}</p>
                            <p className="text-blue-400 text-xs mt-3 font-semibold">미리보기 →</p>
                        </button>
                    ))}
                </div>
            </div>

            {/* 미리보기 모달 */}
            {previewId && (
                <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex flex-col">

                    {/* 모달 상단 바 */}
                    <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-700 shrink-0">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setPreviewId(null)}
                                className="text-slate-400 hover:text-white transition text-sm"
                            >
                                ✕ 닫기
                            </button>
                            <span className="text-white font-bold">
                                {templates.find((t) => t.id === previewId)?.name} 미리보기
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            {templates.map((t) => (
                                <button
                                    key={t.id}
                                    onClick={() => setPreviewId(t.id)}
                                    className={`text-xs px-3 py-1.5 rounded-full transition ${previewId === t.id
                                            ? 'bg-blue-500 text-white'
                                            : 'bg-slate-700 text-slate-400 hover:text-white'
                                        }`}
                                >
                                    {t.name}
                                </button>
                            ))}
                            <button
                                onClick={() => {
                                    setSelectedId(previewId)
                                    handleDownload(previewId)
                                    setPreviewId(null)
                                }}
                                className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-5 py-2 rounded-full font-bold transition ml-2"
                            >
                                이 템플릿 다운로드
                            </button>
                        </div>
                    </div>

                    {/* iframe 미리보기 */}
                    <div className="flex-1 overflow-hidden">
                        <iframe
                            srcDoc={getPreviewHtml(previewId)}
                            className="w-full h-full border-0"
                            title="template-preview"
                        />
                    </div>

                </div>
            )}

        </section>
    )
}

export default Template