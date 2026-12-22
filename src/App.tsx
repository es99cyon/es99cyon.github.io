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
    "올받음 · 전자서명",
    "전자서명 문서 편집과 서명 화면을 개발하고 있습니다. 임시 저장한 문서를 다시 열어 작업을 이어갈 수 있도록 했습니다. 담당자는 사건별 서명 이력을 조회하고 요청 상태별로 문서를 걸러 볼 수 있습니다.",
  ],
  [
    "올받음 · 상담 접수와 관리자 채팅",
    "상담 접수를 여섯 가지 유형으로 나누고, 일부 질문에만 답한 고객도 상담을 이어갈 수 있게 했습니다. 관리자는 채팅에서 전달받은 첨부 파일을 확인하고 접수 내용을 이어서 등록할 수 있습니다.",
  ],
  [
    "올받음 · 안건 검토와 투표",
    "초대 알림에서 해당 안건을 바로 열어 자료를 검토하고, 투표할 때 의견을 선택적으로 남길 수 있도록 구현했습니다.",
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
            저는 화면을 설계할 때 “여기서 멈췄다가 돌아오면 어디서부터 다시 해야
            할까?”를 먼저 생각합니다. 올받음에서 상담 접수와 전자서명을 만들며,
            작성한 내용을 잃지 않고 다음 단계로 넘어갈 수 있도록 작업 흐름을
            다듬고 있습니다.
            <br />
            일상에서 궁금한 건 직접 만들어 봅니다. 게임의 전략부터 모의매매의
            자산 변화까지, 화면에서 결과를 확인하는 과정을 좋아합니다.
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
            "AWS",
            "Codex",
            "Claude",
          ].map((s, i) => (
            <div key={s} className="tech">
              <i>
                {["⚛", "TS", "JS", "</>", "≈", "sc", "Z", "aws", ">_", "✳"][i]}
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
