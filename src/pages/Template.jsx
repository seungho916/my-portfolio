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
    const [selectedId, setSelectedId] = useState('minimal')

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleDownload = () => {
        const selected = templates.find((t) => t.id === selectedId)
        const html = selected.generate(form)
        const blob = new Blob([html], { type: 'text/html' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${form.name || 'portfolio'}-${selectedId}.html`
        a.click()
        URL.revokeObjectURL(url)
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
                    정보를 입력하고 원하는 스타일을 골라 다운로드하세요.
                </p>

                {/* 템플릿 선택 */}
                <div className="grid grid-cols-3 gap-3 mb-10">
                    {templates.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => setSelectedId(t.id)}
                            className={`rounded-2xl p-4 text-left border transition ${selectedId === t.id
                                    ? 'border-blue-500 bg-slate-700'
                                    : 'border-slate-600 bg-slate-900 hover:border-slate-400'
                                }`}
                        >
                            <p className="text-lg mb-1">{t.preview}</p>
                            <p className="text-white font-bold text-sm">{t.name}</p>
                            <p className="text-slate-400 text-xs mt-1">{t.description}</p>
                        </button>
                    ))}
                </div>

                {/* 입력 폼 */}
                <div className="flex flex-col gap-4">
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

                    <button
                        onClick={handleDownload}
                        className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg transition w-full"
                    >
                        {templates.find((t) => t.id === selectedId)?.name} 템플릿 다운로드
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Template