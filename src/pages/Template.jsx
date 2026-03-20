import { useState } from 'react'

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

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleDownload = () => {
        const skillList = form.skills
            .split(',')
            .map((s) => `<li>${s.trim()}</li>`)
            .join('\n      ')

        const html = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${form.name} Portfolio</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: sans-serif; color: #333; }
    .hero { padding: 80px 40px; text-align: center; background: #f9f9f9; }
    .hero h1 { font-size: 2.5rem; margin-bottom: 8px; }
    .hero h2 { font-size: 1.2rem; color: #666; margin-bottom: 16px; }
    .hero p  { font-size: 1rem; color: #888; margin-bottom: 24px; }
    .hero a  { margin: 0 8px; color: #4f8ef7; text-decoration: none; }
    .skills { padding: 60px 40px; }
    .skills h2 { font-size: 1.8rem; margin-bottom: 20px; }
    .skills ul { display: flex; flex-wrap: wrap; gap: 10px; list-style: none; }
    .skills li { background: #eef2ff; color: #4f8ef7; padding: 6px 16px; border-radius: 20px; }
    .projects { padding: 60px 40px; background: #f9f9f9; }
    .projects h2 { font-size: 1.8rem; margin-bottom: 20px; }
    .project-card { background: #fff; border-radius: 12px; padding: 24px; margin-bottom: 16px; }
    .project-card h3 { font-size: 1.2rem; margin-bottom: 8px; }
    .project-card p  { color: #666; margin-bottom: 12px; }
    .project-card a  { color: #4f8ef7; text-decoration: none; }
    .contact { padding: 60px 40px; text-align: center; }
    .contact h2 { font-size: 1.8rem; margin-bottom: 16px; }
    .contact a { color: #4f8ef7; text-decoration: none; font-size: 1rem; margin: 0 12px; }
  </style>
</head>
<body>
  <section class="hero">
    <h1>${form.name}</h1>
    <h2>${form.role}</h2>
    <p>${form.intro}</p>
    <a href="mailto:${form.email}">이메일</a>
    <a href="${form.github}">GitHub</a>
  </section>
  <section class="skills">
    <h2>Skills</h2>
    <ul>
      ${skillList}
    </ul>
  </section>
  <section class="projects">
    <h2>Projects</h2>
    <div class="project-card">
      <h3>${form.projectTitle}</h3>
      <p>${form.projectDesc}</p>
      <a href="${form.projectGithub}">GitHub 보기</a>
    </div>
  </section>
  <section class="contact">
    <h2>Contact</h2>
    <a href="mailto:${form.email}">${form.email}</a>
    <a href="${form.github}">GitHub</a>
  </section>
</body>
</html>`

        const blob = new Blob([html], { type: 'text/html' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${form.name}-portfolio.html`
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
                    아래 정보를 입력하면 바로 적용된 HTML 파일을 다운로드할 수 있어요.
                </p>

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
                        내 정보로 템플릿 다운로드
                    </button>

                </div>
            </div>
        </section>
    )
}

export default Template