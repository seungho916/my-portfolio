const templateCode = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Portfolio Template</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: sans-serif; color: #333; }

    /* Hero */
    .hero { padding: 80px 40px; text-align: center; background: #f9f9f9; }
    .hero h1 { font-size: 2.5rem; margin-bottom: 8px; }
    .hero h2 { font-size: 1.2rem; color: #666; margin-bottom: 16px; }
    .hero p  { font-size: 1rem; color: #888; margin-bottom: 24px; }
    .hero a  { margin: 0 8px; color: #4f8ef7; text-decoration: none; }

    /* Skills */
    .skills { padding: 60px 40px; }
    .skills h2 { font-size: 1.8rem; margin-bottom: 20px; }
    .skills ul { display: flex; flex-wrap: wrap; gap: 10px; list-style: none; }
    .skills li { background: #eef2ff; color: #4f8ef7; padding: 6px 16px; border-radius: 20px; }

    /* Projects */
    .projects { padding: 60px 40px; background: #f9f9f9; }
    .projects h2 { font-size: 1.8rem; margin-bottom: 20px; }
    .project-card { background: #fff; border-radius: 12px; padding: 24px; margin-bottom: 16px; }
    .project-card h3 { font-size: 1.2rem; margin-bottom: 8px; }
    .project-card p  { color: #666; margin-bottom: 12px; }
    .project-card a  { color: #4f8ef7; text-decoration: none; }

    /* Contact */
    .contact { padding: 60px 40px; text-align: center; }
    .contact h2 { font-size: 1.8rem; margin-bottom: 16px; }
    .contact a { color: #4f8ef7; text-decoration: none; font-size: 1rem; margin: 0 12px; }
  </style>
</head>
<body>

  <section class="hero">
    <h1>Your Name</h1>
    <h2>Frontend Developer</h2>
    <p>안녕하세요! 자기소개를 여기에 작성하세요.</p>
    <a href="mailto:your@email.com">이메일</a>
    <a href="https://github.com/yourname">GitHub</a>
  </section>

  <section class="skills">
    <h2>Skills</h2>
    <ul>
      <li>React</li>
      <li>JavaScript</li>
      <li>HTML</li>
      <li>CSS</li>
    </ul>
  </section>

  <section class="projects">
    <h2>Projects</h2>
    <div class="project-card">
      <h3>프로젝트 이름</h3>
      <p>프로젝트 설명을 여기에 작성하세요.</p>
      <a href="#">GitHub 보기</a>
    </div>
  </section>

  <section class="contact">
    <h2>Contact</h2>
    <a href="mailto:your@email.com">your@email.com</a>
    <a href="https://github.com/yourname">GitHub</a>
  </section>

</body>
</html>`

export default templateCode