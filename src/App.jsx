import { useEffect, useState } from "react";
import { T, SKILLS, SOFT_SKILLS, PROJECTS, LINKS, CV_URL, LINKEDIN } from "./data";

const NAV = [
  ["n1", "about"],
  ["n2", "skills"],
  ["n3", "exp"],
  ["n4", "projects"],
  ["n5", "contact"],
];
const MARQUEE = [...SKILLS, "Economics", "Finance"];

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rv").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const s = localStorage.getItem("lang");
      return T[s] ? s : "uz";
    } catch {
      return "uz";
    }
  });
  const [ri, setRi] = useState(0);
  const t = T[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* e'tiborsiz */
    }
  }, [lang]);

  useEffect(() => {
    const id = setInterval(() => setRi((i) => i + 1), 2400);
    return () => clearInterval(id);
  }, []);

  useReveal();

  return (
    <>
      <header>
        <a className="logo" href="#top">B.O</a>
        <nav>
          {NAV.map(([k, id]) => (
            <a key={k} href={"#" + id}>{t[k]}</a>
          ))}
        </nav>
        <div className="lang">
          {Object.keys(T).map((l) => (
            <button key={l} className={l === lang ? "on" : ""} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <section className="hero" id="top">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
        <p className="hi"><b>👋</b> <span>{t.hi}</span></p>
        <h1>Bekhruzbek<span>Odashev</span></h1>
        <div className="role">
          <em key={lang + ri}>{t.roles[ri % t.roles.length]}</em>
        </div>
        <p className="sub">{t.sub}</p>
        <div className="btns">
          <a className="btn p" href="#projects">{t.cta1}</a>
          <a className="btn" href={CV_URL || LINKEDIN} target="_blank" rel="noopener noreferrer">
            📄 <span>{t.cv}</span>
          </a>
        </div>
        <span className="chip">💻</span>
        <span className="chip">📈</span>
        <span className="chip">🚀</span>
      </section>

      <div className="mq" aria-hidden="true">
        <div>
          {[...MARQUEE, ...MARQUEE].map((x, i) => (
            <span key={i}>{x} ✦</span>
          ))}
        </div>
      </div>

      <section id="about">
        <h2 className="rv"><span>{t.n1}</span></h2>
        <div className="ab rv">
          <p>{t.about}</p>
          <div className="st">
            <div className="stat"><b>4</b><span>{t.s1}</span></div>
            <div className="stat"><b>3</b><span>{t.s2}</span></div>
            <div className="stat"><b>2</b><span>{t.s3}</span></div>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2 className="rv"><span>{t.n2}</span></h2>
        <div className="sk rv">
          {SKILLS.map((x) => (
            <span key={x}>{x}</span>
          ))}
          {SOFT_SKILLS[lang].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </section>

      <section id="exp">
        <h2 className="rv"><span>{t.n3}</span></h2>
        <div className="tl rv">
          {["e1", "e2", "e3", "e4"].map((k) => (
            <div key={k}>
              <h3>{t[k + "t"]}</h3>
              <p>{t[k + "d"]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects">
        <h2 className="rv"><span>{t.n4}</span></h2>
        <div className="pg rv">
          {PROJECTS.map((p) => {
            const body = (
              <>
                <div className="pv">{p.emoji}</div>
                <div className="pb">
                  <h3>{p.title}</h3>
                  <p>{t[p.key]}</p>
                  <div className="tg">
                    {p.tags.map((g) => (
                      <i key={g}>{g}</i>
                    ))}
                  </div>
                  {p.url && <span className="go">{t.open}</span>}
                </div>
              </>
            );
            return p.url ? (
              <a key={p.key} className="pc" href={p.url} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            ) : (
              <div key={p.key} className="pc">{body}</div>
            );
          })}
        </div>
      </section>

      <section id="contact" style={{ paddingTop: 0 }}>
        <div className="ct rv">
          <h2><span>{t.n5}</span></h2>
          <p>{t.ctx}</p>
          <div className="btns">
            {LINKS.map((l) => (
              <a key={l.name} className="btn" href={l.url} target="_blank" rel="noopener noreferrer">
                {l.icon} {l.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer>© 2026 Bekhruzbek Odashev</footer>
    </>
  );
}
