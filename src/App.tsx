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
  ["Memovie", "프론트엔드 개발자", "2021.07 – 2022.07"],
  ["GmateSYStems", "시스템 엔지니어", "2018.07 – 2019.04"],
];
const items = [
  [
    "카카오 메시지 기능 개선",
    "고객이 메시지 사용 중 겪은 불편을 바탕으로 기존 기능을 수정하고 요청한 기능을 추가했습니다.",
    "",
  ],
  [
    "홈페이지 전반 개선",
    "홈페이지를 이용할 때 불편했던 부분을 찾아 화면과 기능을 전반적으로 개선했습니다.",
    "",
  ],
  [
    "Momentum 대시보드",
    "시계와 날씨, 할 일 목록을 한 화면에 구성했습니다. 할 일을 추가하거나 삭제하면 변경 사항을 브라우저에 저장합니다.",
    "javascript-momentum",
    "JavaScript",
  ],
  [
    "React 로그인 화면",
    "Material UI의 입력 필드, 체크박스, 버튼을 조합해 이메일과 비밀번호로 로그인하는 화면을 구현했습니다.",
    "reactMui",
    "React · TypeScript · MUI",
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
            <img src="./dm.jpg" alt="김동민" />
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
            시스템 엔지니어로 시작해 프론트엔드 개발자가 되었습니다.
            <br />
            사용자가 겪는 불편을 찾고, React와 TypeScript로 쓰기 편한 화면을
            만듭니다.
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
            {items
              .slice(n === 2 ? 0 : 2, n === 2 ? 2 : 4)
              .map(([name, desc, url, tech]) => (
                <div className="project" key={name}>
                  <h3>
                    {url ? (
                      <a
                        href={github + "/" + url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {name}
                        {icon("out")}
                      </a>
                    ) : (
                      name
                    )}
                  </h3>
                  <p>{desc}</p>
                  {tech && <small>{tech}</small>}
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
            "Sass",
            "AWS",
          ].map((s, i) => (
            <div key={s} className="tech">
              <i>{["⚛", "TS", "JS", "</>", "S", "aws"][i]}</i>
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
