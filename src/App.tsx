import React, { useState } from "react";
const paths: { [k: string]: string } = {
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2z",
  job: "M3 7h18v13H3zM8 7V4h8v3M3 11q9 5 18 0M12 12v3",
  code: "M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18",
  mail: "M2 5h20v14H2zM2 6l10 7 10-7",
  link: "M10 14a5 5 0 0 1 0-7l3-3a5 5 0 0 1 7 7l-2 2M14 10a5 5 0 0 1 0 7l-3 3a5 5 0 0 1-7-7l2-2",
  out: "M6 18L18 6M7 6h11v11",
  pdf: "M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5",
  copy: "M9 9h12v12H9zM5 15H3V3h12v2",
  ok: "M4 12l5 5L20 6",
  pin: "M14 3l7 7-3 1-5 5v4l-9-9h4l5-5zM8 16l-5 5",
  phone: "M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4C11 24 0 12 4 3Z",
};
const icon = (n: string) => (
  <svg aria-hidden="true" viewBox="0 0 24 24">
    <path d={paths[n]} />
  </svg>
);
const github = "https://github.com/es99cyon",
  email = "ey1114s@gmail.com";
const jobs = [
  ["올받음", "프론트엔드 개발자", "재직 중"],
  ["Memovie", "프론트엔드 개발자", "2021.07 – 2022.07"],
  ["GmateSYStems", "시스템 엔지니어", "2018.07 – 2019.04"],
];
const workProjects = [
  [
    "올받음 어드민 · 위치 검색과 손해사정사 배정",
    "카카오맵 API를 연동해 병원명이나 지역명으로 장소를 검색하고, 선택한 위치의 좌표를 저장하도록 구현했습니다. 담당자가 손해사정사별 추천 근거를 비교하고 바로 배정할 수 있도록 목록을 구성했습니다.",
  ],
  [
    "왓슨 · 사건 관리와 업무 메모",
    "손해사정사가 배정받을 보험상품 유형을 직접 선택하고 저장할 수 있도록 구현했습니다. 사건별 업무 메모에는 CKEditor를 적용해 서식을 유지하며 내용을 작성하고 수정할 수 있게 했습니다.",
  ],
  [
    "왓슨 · 전자서명 편집기 개발 중",
    "PDF 위에서 서명란과 입력란의 위치와 크기를 조절하는 편집기를 개발하고 있습니다. 서명란을 한 번 클릭하면 선택하고 두 번 클릭하면 서명창이 열리도록 동작을 구분했습니다.",
  ],
  [
    "올받음 웹 · 검색엔진 최적화(SEO)",
    "Next.js의 generateMetadata로 게시글마다 제목과 설명, 공유용 이미지가 달라지도록 구현했습니다. 같은 글에 여러 경로로 접근해도 검색엔진이 대표 주소를 식별하도록 canonical URL을 지정했습니다.",
  ],
  [
    "올받음 웹 · 네이버 애널리틱스와 전환 추적",
    "새로고침 없이 페이지가 바뀌어도 방문이 집계되도록 경로와 검색 조건의 변화를 추적했습니다. 같은 화면의 중복 집계를 방지하고 유료 상담 결제 완료 시 전환 이벤트를 전송하도록 연동했습니다.",
  ],
];
const personalProjects = [
  [
    "랜덤 타워 디펜스",
    "무작위로 주어지는 타워를 어디에 배치할지 판단하며 적의 공격을 막는 전략 게임입니다.",
  ],
  [
    "모의매매",
    "가상 자금으로 매수와 매도를 연습하고, 거래에 따라 보유 자산이 어떻게 달라지는지 확인하는 프로젝트입니다.",
  ],
  [
    "Momentum 대시보드",
    "날씨와 시계, 할 일 목록을 한 화면에 모았습니다. 할 일은 브라우저에 저장해 다시 열어도 그대로 남습니다.",
  ],
  [
    "개발자 포트폴리오",
    "React와 TypeScript로 만든 이 사이트입니다. 모바일에서는 한 열로 읽고, 인쇄할 때는 전체 경력을 한 장에 볼 수 있도록 구성했습니다.",
  ],
];
const tabs = ["전체", "경력", "실무 프로젝트", "개인 프로젝트"];
function Contact() {
  const [msg, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      set("복사 완료");
    } catch {
      window.prompt("이메일 주소를 복사하세요", email);
    }
    setTimeout(() => set(""), 1800);
  }
  return (
    <section id="contact">
      <h2>연락처</h2>
      <div className="line">
        <a href={"mailto:" + email}>
          {icon("mail")}
          {email}
        </a>
        <button className="copy" aria-label="이메일 복사" onClick={copy}>
          {icon(msg ? "ok" : "copy")}
          <small role="status">{msg}</small>
        </button>
      </div>
      <a href="tel:01042000766">{icon("phone")}010-4200-0766</a>
    </section>
  );
}
export default function App() {
  const [tab, select] = useState(0);
  function go(n: number) {
    select(n === 2 ? 0 : n);
    requestAnimationFrame(() =>
      document
        .getElementById(n === 2 ? "projects" : n ? "feed" : "top")!
        .scrollIntoView(),
    );
  }
  return (
    <div className="page" id="top">
      <nav>
        <button className="logo" onClick={() => go(0)}>
          dm<span>.</span>
        </button>
        {["프로필", "경력", "프로젝트"].map((s, i) => (
          <button
            key={s}
            className={tab === i || (i === 2 && tab === 3) ? "active" : ""}
            onClick={() => go(i)}
          >
            {icon(["user", "job", "code"][i])}
            {s}
          </button>
        ))}
        <a href="#contact">{icon("mail")}연락처</a>
        <button className="primary" onClick={() => window.print()}>
          {icon("pdf")}이력서 PDF
        </button>
      </nav>
      <main>
        <header>
          <b>김동민</b>
          <small>Frontend Developer</small>
          <button
            aria-label="이력서 인쇄 또는 PDF 저장"
            onClick={() => window.print()}
          >
            {icon("pdf")}
          </button>
        </header>
        <div className="cover" style={{ backgroundImage: "url(./sea.png)" }} />
        <div className="bio">
          <div className="actions">
            <img src="./dongmin.jpg" alt="김동민" />
            <a
              className="outline"
              href={github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub {icon("out")}
            </a>
            <a className="dark" href={"mailto:" + email}>
              연락하기
            </a>
          </div>
          <h1>김동민</h1>
          <small>@es99cyon</small>
          <h2>
            <span>5년차</span> 프론트엔드 개발자
          </h2>
          <p>
            복잡한 업무일수록 사용자가 기억해야 할 것은 적어야 한다고
            생각합니다. 지금 무엇이 선택됐고, 어디까지 저장됐으며, 다음에 무엇을
            할 수 있는지 화면에서 분명히 보여주는 것이 제 설계 기준입니다.
            <br />
            입력 오류와 응답 지연 같은 예외 상황을 살피고, 같은 행동에는
            어디서나 같은 결과가 돌아오도록 컴포넌트와 상태를 설계합니다.
          </p>
          <div className="meta">
            <a href={github}>{icon("link")}github.com/es99cyon</a>
            <a href={"mailto:" + email}>
              {icon("mail")}
              {email}
            </a>
          </div>
        </div>
        <div id="feed">
          {tabs.map((s, i) => (
            <button key={s} aria-pressed={tab === i} onClick={() => select(i)}>
              <b>{s}</b>
            </button>
          ))}
        </div>
        <section hidden={tab !== 0 && tab !== 1}>
          <h2>{icon("pin")}주요 경력</h2>
          {jobs.map(([company, role, date], i) => (
            <article key={company}>
              <strong className={"mark m" + i}>{company[0]}</strong>
              <div>
                <h3>{company}</h3>
                {role}
              </div>
              <small>{date}</small>
            </article>
          ))}
        </section>
        {[2, 3].map((n) => (
          <section
            id={n === 2 ? "projects" : "personal"}
            key={n}
            hidden={tab !== 0 && tab !== n}
          >
            <h2>
              {icon(n === 2 ? "job" : "code")}
              {tabs[n]}
            </h2>
            {(n === 2 ? workProjects : personalProjects).map(([name, desc]) => (
              <div className="project" key={name}>
                <h3>{name}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </section>
        ))}
      </main>
      <aside>
        <section>
          <h2>기술 스택</h2>
          {[
            "React",
            "TypeScript",
            "JavaScript",
            "HTML5 · CSS3",
            "Tailwind CSS",
            "styled-components",
            "Zustand",
            "TanStack Query",
            "AWS",
            "Codex",
            "Claude",
          ].map((s, i) => (
            <div key={s} className="tech">
              <i>
                {
                  [
                    "⚛",
                    "TS",
                    "JS",
                    "</>",
                    "≈",
                    "sc",
                    "Z",
                    "TQ",
                    "aws",
                    ">_",
                    "✳",
                  ][i]
                }
              </i>
              {s}
            </div>
          ))}
        </section>
        <Contact />
        <footer>© 김동민 · @es99cyon</footer>
      </aside>
    </div>
  );
}
