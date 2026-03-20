const templates = [
    {
        id: 'minimal',
        name: 'Minimal',
        description: '타이포 중심의 세로 레이아웃',
        preview: '⬜ 화이트 / 심플 / 모던',
        generate: (form) => {
            const skillList = form.skills
                .split(',')
                .map((s) => `<li>${s.trim()}</li>`)
                .join('\n        ')

            return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${form.name} Portfolio</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Helvetica Neue', sans-serif; color: #111; background: #fff; }

    .container { max-width: 600px; margin: 0 auto; padding: 120px 24px; }

    .tag { font-size: 0.75rem; letter-spacing: 4px; text-transform: uppercase; color: #aaa; margin-bottom: 20px; }
    .hero h1 { font-size: 4rem; font-weight: 800; line-height: 1; letter-spacing: -2px; margin-bottom: 16px; }
    .hero h2 { font-size: 1rem; color: #888; font-weight: 400; margin-bottom: 28px; }
    .hero p { color: #555; line-height: 2; border-left: 2px solid #eee; padding-left: 20px; margin-bottom: 40px; }
    .hero-links { display: flex; gap: 12px; }
    .hero-links a { text-decoration: none; font-size: 0.85rem; font-weight: 600; padding: 10px 20px; border-radius: 4px; }
    .btn-dark { background: #111; color: #fff; }
    .btn-light { border: 1px solid #ddd; color: #555; }

    .divider { border: none; border-top: 1px solid #eee; margin: 80px 0; }

    .section-label { font-size: 0.7rem; letter-spacing: 4px; text-transform: uppercase; color: #bbb; margin-bottom: 32px; }

    .skills ul { list-style: none; display: flex; flex-direction: column; gap: 0; }
    .skills li { padding: 16px 0; border-bottom: 1px solid #f0f0f0; font-size: 1rem; color: #333; display: flex; align-items: center; gap: 12px; }
    .skills li::before { content: ''; width: 6px; height: 6px; background: #111; border-radius: 50%; flex-shrink: 0; }

    .project { padding: 32px 0; border-bottom: 1px solid #f0f0f0; }
    .project-num { font-size: 0.75rem; color: #bbb; letter-spacing: 2px; margin-bottom: 8px; }
    .project h3 { font-size: 1.4rem; font-weight: 700; margin-bottom: 10px; }
    .project p { color: #777; line-height: 1.8; margin-bottom: 16px; font-size: 0.95rem; }
    .project a { font-size: 0.85rem; color: #111; text-decoration: none; font-weight: 600; border-bottom: 1px solid #111; padding-bottom: 2px; }

    .contact-wrap { padding-top: 40px; }
    .contact-wrap h2 { font-size: 2.5rem; font-weight: 800; letter-spacing: -1px; margin-bottom: 24px; }
    .contact-links { display: flex; flex-direction: column; gap: 12px; }
    .contact-links a { text-decoration: none; color: #333; font-size: 1rem; display: flex; align-items: center; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid #eee; }
    .contact-links a span { color: #bbb; font-size: 1.2rem; }
  </style>
</head>
<body>
  <div class="container">

    <section class="hero">
      <p class="tag">Portfolio</p>
      <h1>${form.name}</h1>
      <h2>${form.role}</h2>
      <p>${form.intro}</p>
      <div class="hero-links">
        <a href="mailto:${form.email}" class="btn-dark">이메일 보내기</a>
        <a href="${form.github}" class="btn-light">GitHub</a>
      </div>
    </section>

    <hr class="divider"/>

    <section class="skills">
      <p class="section-label">Skills</p>
      <ul>${skillList}</ul>
    </section>

    <hr class="divider"/>

    <section class="projects">
      <p class="section-label">Projects</p>
      <div class="project">
        <p class="project-num">01</p>
        <h3>${form.projectTitle}</h3>
        <p>${form.projectDesc}</p>
        <a href="${form.projectGithub}">GitHub 보기</a>
      </div>
    </section>

    <hr class="divider"/>

    <section class="contact-wrap">
      <h2>같이 일해요.</h2>
      <div class="contact-links">
        <a href="mailto:${form.email}">${form.email} <span>→</span></a>
        <a href="${form.github}">GitHub <span>→</span></a>
      </div>
    </section>

  </div>
</body>
</html>`
        }
    },

    {
        id: 'dark',
        name: 'Dark',
        description: '사이드바 + 메인 2단 레이아웃',
        preview: '⬛ 블랙 / 사이드바 / 세련',
        generate: (form) => {
            const skillList = form.skills
                .split(',')
                .map((s) => `<li>${s.trim()}</li>`)
                .join('\n        ')

            return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${form.name} Portfolio</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Helvetica Neue', sans-serif; background: #0a0a0a; color: #eee; display: flex; min-height: 100vh; }

    /* 사이드바 */
    .sidebar { width: 280px; min-height: 100vh; background: #111; border-right: 1px solid #222; padding: 60px 32px; position: fixed; top: 0; left: 0; display: flex; flex-direction: column; gap: 48px; }
    .sidebar-name { font-size: 1.3rem; font-weight: 800; color: #fff; }
    .sidebar-role { font-size: 0.8rem; color: #555; margin-top: 4px; letter-spacing: 1px; }
    .nav { display: flex; flex-direction: column; gap: 4px; }
    .nav a { text-decoration: none; color: #555; font-size: 0.85rem; padding: 8px 0; border-bottom: 1px solid #1a1a1a; transition: color 0.2s; cursor: pointer; }
    .nav a:hover { color: #fff; }
    .sidebar-links { margin-top: auto; display: flex; flex-direction: column; gap: 8px; }
    .sidebar-links a { text-decoration: none; color: #444; font-size: 0.8rem; }
    .sidebar-links a:hover { color: #fff; }

    /* 메인 */
    .main { margin-left: 280px; flex: 1; padding: 80px 60px; max-width: 800px; }

    .section { margin-bottom: 100px; }
    .section-badge { display: inline-block; background: #1a1a1a; border: 1px solid #333; color: #666; font-size: 0.7rem; letter-spacing: 3px; text-transform: uppercase; padding: 4px 12px; border-radius: 999px; margin-bottom: 32px; }

    .hero-title { font-size: 3.5rem; font-weight: 800; line-height: 1.1; letter-spacing: -2px; margin-bottom: 20px; }
    .hero-title span { color: #333; }
    .hero-intro { color: #666; line-height: 1.9; max-width: 480px; margin-bottom: 32px; font-size: 0.95rem; }
    .hero-btn { display: inline-block; background: #fff; color: #000; text-decoration: none; padding: 12px 28px; border-radius: 999px; font-weight: 700; font-size: 0.85rem; }

    .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: #1a1a1a; border: 1px solid #1a1a1a; border-radius: 12px; overflow: hidden; }
    .skill-item { background: #0a0a0a; padding: 20px; font-size: 0.9rem; color: #888; }

    .project-card { border: 1px solid #1a1a1a; border-radius: 16px; padding: 32px; background: #0f0f0f; }
    .project-card:hover { border-color: #333; }
    .project-num { font-size: 3rem; font-weight: 800; color: #1a1a1a; margin-bottom: 16px; line-height: 1; }
    .project-card h3 { font-size: 1.4rem; font-weight: 700; color: #fff; margin-bottom: 10px; }
    .project-card p { color: #555; line-height: 1.8; margin-bottom: 20px; }
    .project-card a { color: #fff; text-decoration: none; font-size: 0.85rem; border: 1px solid #333; padding: 8px 18px; border-radius: 999px; }

    .contact-title { font-size: 3rem; font-weight: 800; letter-spacing: -2px; margin-bottom: 32px; }
    .contact-item { display: flex; align-items: center; justify-content: space-between; padding: 20px 0; border-bottom: 1px solid #1a1a1a; }
    .contact-item a { color: #eee; text-decoration: none; font-size: 0.95rem; }
    .contact-arrow { color: #333; }

    @media (max-width: 768px) {
      body { flex-direction: column; }
      .sidebar { position: relative; width: 100%; min-height: auto; }
      .main { margin-left: 0; padding: 40px 24px; }
    }
  </style>
</head>
<body>

  <aside class="sidebar">
    <div>
      <div class="sidebar-name">${form.name}</div>
      <div class="sidebar-role">${form.role}</div>
    </div>
      <nav class="nav">
      <a onclick="document.getElementById('about').scrollIntoView({behavior:'smooth'}); return false;">About</a>
      <a onclick="document.getElementById('skills').scrollIntoView({behavior:'smooth'}); return false;">Skills</a>
      <a onclick="document.getElementById('projects').scrollIntoView({behavior:'smooth'}); return false;">Projects</a>
      <a onclick="document.getElementById('contact').scrollIntoView({behavior:'smooth'}); return false;">Contact</a>
    </nav>
    <div class="sidebar-links">
      <a href="mailto:${form.email}">${form.email}</a>
      <a href="${form.github}">GitHub</a>
    </div>
  </aside>

  <main class="main">

    <section class="section" id="about">
      <span class="section-badge">About</span>
      <h1 class="hero-title">${form.name}<br/><span>입니다.</span></h1>
      <p class="hero-intro">${form.intro}</p>
      <a href="mailto:${form.email}" class="hero-btn">연락하기</a>
    </section>

    <section class="section" id="skills">
      <span class="section-badge">Skills</span>
      <div class="skills-grid">
        ${form.skills.split(',').map((s) => `<div class="skill-item">${s.trim()}</div>`).join('\n        ')}
      </div>
    </section>

    <section class="section" id="projects">
      <span class="section-badge">Projects</span>
      <div class="project-card">
        <div class="project-num">01</div>
        <h3>${form.projectTitle}</h3>
        <p>${form.projectDesc}</p>
        <a href="${form.projectGithub}">GitHub 보기</a>
      </div>
    </section>

    <section class="section" id="contact">
      <span class="section-badge">Contact</span>
      <h2 class="contact-title">같이<br/>일해요.</h2>
      <div class="contact-item">
        <a href="mailto:${form.email}">${form.email}</a>
        <span class="contact-arrow">→</span>
      </div>
      <div class="contact-item">
        <a href="${form.github}">GitHub</a>
        <span class="contact-arrow">→</span>
      </div>
    </section>

  </main>

</body>
</html>`
        }
    },

    {
        id: 'colorful',
        name: 'Colorful',
        description: '히어로 분할 + 카드 그리드 레이아웃',
        preview: '🟦 블루 / 그리드 / 활기찬',
        generate: (form) => {
            const skillList = form.skills
                .split(',')
                .map((s) => `<div class="skill-tag">${s.trim()}</div>`)
                .join('\n        ')

            return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${form.name} Portfolio</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Helvetica Neue', sans-serif; background: #f5f5f5; color: #111; }

    /* 히어로 — 좌우 분할 */
    .hero { display: grid; grid-template-columns: 1fr 1fr; min-height: 100vh; }
    .hero-left { background: #111; color: #fff; padding: 80px 60px; display: flex; flex-direction: column; justify-content: center; }
    .hero-left .label { font-size: 0.7rem; letter-spacing: 4px; text-transform: uppercase; color: #555; margin-bottom: 24px; }
    .hero-left h1 { font-size: 3.5rem; font-weight: 800; line-height: 1.1; letter-spacing: -2px; margin-bottom: 16px; }
    .hero-left h2 { font-size: 1rem; color: #666; font-weight: 400; margin-bottom: 32px; }
    .hero-left a { display: inline-block; background: #4f8ef7; color: #fff; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: 700; font-size: 0.9rem; }
    .hero-right { background: #4f8ef7; padding: 80px 60px; display: flex; flex-direction: column; justify-content: center; }
    .hero-right p { color: rgba(255,255,255,0.85); font-size: 1.2rem; line-height: 2; margin-bottom: 40px; }
    .hero-right a { color: #fff; text-decoration: none; font-size: 0.85rem; border-bottom: 1px solid rgba(255,255,255,0.4); padding-bottom: 4px; }

    /* 섹션 */
    .section { padding: 80px 60px; }
    .section-header { display: flex; align-items: baseline; gap: 16px; margin-bottom: 40px; }
    .section-header h2 { font-size: 2rem; font-weight: 800; }
    .section-header span { font-size: 0.75rem; letter-spacing: 3px; text-transform: uppercase; color: #aaa; }

    /* Skills — 가로 스크롤 태그 */
    .skills-wrap { display: flex; flex-wrap: wrap; gap: 10px; }
    .skill-tag { background: #fff; border: 2px solid #111; color: #111; padding: 8px 20px; border-radius: 8px; font-weight: 700; font-size: 0.85rem; }

    /* Projects — 그리드 카드 */
    .projects { background: #111; color: #fff; }
    .projects .section-header h2 { color: #fff; }
    .projects .section-header span { color: #444; }
    .project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
    .project-card { background: #1a1a1a; border-radius: 16px; padding: 32px; display: flex; flex-direction: column; gap: 12px; }
    .project-card .num { font-size: 0.75rem; color: #444; letter-spacing: 2px; }
    .project-card h3 { font-size: 1.2rem; font-weight: 700; color: #fff; }
    .project-card p { color: #666; font-size: 0.9rem; line-height: 1.7; flex: 1; }
    .project-card a { color: #4f8ef7; text-decoration: none; font-size: 0.85rem; font-weight: 600; margin-top: auto; }

    /* Contact */
    .contact { background: #4f8ef7; color: #fff; text-align: center; padding: 100px 60px; }
    .contact h2 { font-size: 3rem; font-weight: 800; letter-spacing: -2px; margin-bottom: 12px; }
    .contact p { opacity: 0.8; margin-bottom: 40px; font-size: 1rem; }
    .contact-btns { display: flex; gap: 12px; justify-content: center; }
    .contact-btns a { text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 700; font-size: 0.9rem; }
    .btn-white { background: #fff; color: #4f8ef7; }
    .btn-outline { border: 2px solid rgba(255,255,255,0.5); color: #fff; }

    @media (max-width: 768px) {
      .hero { grid-template-columns: 1fr; }
      .project-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>

  <!-- 히어로: 좌우 분할 -->
  <section class="hero">
    <div class="hero-left">
      <p class="label">Portfolio</p>
      <h1>${form.name}</h1>
      <h2>${form.role}</h2>
      <a href="mailto:${form.email}">이메일 보내기</a>
    </div>
    <div class="hero-right">
      <p>${form.intro}</p>
      <a href="${form.github}">GitHub 방문하기 →</a>
    </div>
  </section>

  <!-- Skills -->
  <section class="section">
    <div class="section-header">
      <h2>Skills</h2>
      <span>기술 스택</span>
    </div>
    <div class="skills-wrap">
      ${skillList}
    </div>
  </section>

  <!-- Projects -->
  <section class="section projects">
    <div class="section-header">
      <h2>Projects</h2>
      <span>프로젝트</span>
    </div>
    <div class="project-grid">
      <div class="project-card">
        <span class="num">PROJECT 01</span>
        <h3>${form.projectTitle}</h3>
        <p>${form.projectDesc}</p>
        <a href="${form.projectGithub}">GitHub 보기 →</a>
      </div>
      <div class="project-card" style="background:#222; display:flex; align-items:center; justify-content:center;">
        <p style="color:#333; text-align:center; font-size:0.9rem;">다음 프로젝트<br/>Coming Soon</p>
      </div>
    </div>
  </section>

  <!-- Contact -->
  <section class="contact">
    <h2>함께 만들어요.</h2>
    <p>새로운 프로젝트나 기회에 대해 이야기 나눠요.</p>
    <div class="contact-btns">
      <a href="mailto:${form.email}" class="btn-white">이메일 보내기</a>
      <a href="${form.github}" class="btn-outline">GitHub</a>
    </div>
  </section>

</body>
</html>`
        }
    }
]

export default templates