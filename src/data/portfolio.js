const portfolioData = {

    // ✏️ 본인 정보로 바꿔주세요
    name: "홍길동",
    role: "Frontend Developer",
    intro: "안녕하세요! React를 좋아하는 개발자입니다.",
    email: "your@email.com",
    github: "https://github.com/yourname",

    // ✏️ 기술 스택
    skills: [
        "React", "JavaScript", "HTML", "CSS", "Git"
    ],

    // ✏️ 프로젝트 목록 (2~3개 정도)
    projects: [
        {
            id: 1,
            title: "Todo List App",
            description: "React로 만든 개인 할 일 관리 앱",
            skills: ["React", "CSS"],
            github: "https://github.com/yourname/todo",
        },
        {
            id: 2,
            title: "Portfolio Site",
            description: "지금 보고 있는 이 포트폴리오 사이트",
            skills: ["React", "Vite"],
            github: "https://github.com/yourname/portfolio",
        },
    ],

    // ✏️ 템플릿 정보 (나중에 다운로드 기능에서 사용)
    template: {
        name: "Clean Portfolio Template",
        description: "깔끔한 개인 포트폴리오 HTML 템플릿입니다. 자유롭게 수정해서 사용하세요.",
        version: "v1.0",
        license: "MIT",
    }

}

export default portfolioData