import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/golos-text";
import "@fontsource-variable/literata";
import logo from "./brand.webp";
import nastya from "./anastasia.webp";
import sasha from "./alexandra.webp";
import zaal from "./venue.webp";
import stage from "./stage.webp";
import "./style.css";
import Light from "./Light";
import { event } from "./event";

const topics = [
  [
    "Эмоции",
    "Как помочь ребёнку пережить злость и понять, когда пора переходить от слов к действиям?",
    "4–12 лет",
  ],
  [
    "Границы",
    "Как сказать «нет» и остаться рядом, даже когда ребёнок очень расстроен?",
    "4–18 лет",
  ],
  [
    "Режим",
    "Как договориться о сне и гаджетах, если «ещё пять минут» растягиваются на час?",
    "4–12 лет",
  ],
  [
    "Подростки",
    "Как дать подростку больше свободы и сохранить семейные правила?",
    "12–18 лет",
  ],
];
const program = [
  [
    "Эмоции",
    "«Я уже сказала, что понимаю его. А он всё равно кричит»",
    "Что значит выдерживать сильные чувства ребёнка и как понять, что он готов вас услышать. Обсудим, когда стоит назвать эмоцию, а когда лучше помочь ребёнку выбрать, что делать дальше. Отдельно поговорим о высокочувствительных детях.",
  ],
  [
    "Границы",
    "«Каждый раз обещаю себе, что сегодня не уступлю»",
    "Разберём, как из желания поскорее закончить ссору рождается привычка отменять запреты. Посмотрим на частые ошибки взрослых и подберём слова, которые помогут признать чувства ребёнка и сохранить своё решение.",
  ],
  [
    "Режим",
    "«Ещё один мультик, и честно пойдём спать»",
    "На примере обычного вечера разберём, как связаны сон, время бодрствования и гаджеты. Обсудим, о чём договориться заранее и как действовать, если в назначенное время ребёнок отказывается выключать экран.",
  ],
  [
    "Подростки",
    "«Мне уже пятнадцать. Почему вы всё решаете за меня?»",
    "На примере спора о времени возвращения домой сравним три стиля воспитания. Обсудим, какие решения подросток уже может принимать сам и за что по-прежнему отвечает взрослый.",
  ],
];
const speakers = [
  [
    "Анастасия Хрунакова",
    "Врач-психиатр, детский психолог",
    "С 2018 года работает с детьми. Основала «Кроха спит», помогла более 6 000 семей. На встрече разберёт, как поддержать ребёнка в момент сильных эмоций и сохранить границы.",
  ],
  [
    "Александра Изюменко",
    "Психолог",
    "На примере спора о том, во сколько возвращаться домой, покажет, где заканчивается разумная свобода и начинается попустительство. Объяснит, как договариваться с подростком без угроз.",
  ],
];
const nav = [
  ["program", "Программа"],
  ["speakers", "Ведущие"],
  ["venue", "Место встречи"],
];
function Brand({ bottom = false }) {
  return (
    <a className="brand" href="#top">
      <svg viewBox="22 7 110 42" role="img" aria-label="Лоза">
        <defs>
          <filter
            id={bottom ? "footLogo" : "headLogo"}
            colorInterpolationFilters="sRGB"
          >
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.5 -0.5 -0.5 0 1.32"
            />
          </filter>
        </defs>
        <image
          width="183"
          height="60"
          href={logo}
          filter={bottom ? "url(#footLogo)" : "url(#headLogo)"}
        />
      </svg>
    </a>
  );
}
function Hero() {
  const [active, set] = useState(0),
    [open, menu] = useState(false);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") menu(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <section id="top" className="hero">
      <Light />
      <header>
        <Brand />
        <nav className={open ? "show" : ""}>
          {nav.map(([id, n]) => (
            <a key={id} href={"#" + id} onClick={() => menu(false)}>
              {n}
            </a>
          ))}
        </nav>
        <a href="#join" className="pill small" onClick={() => menu(false)}>
          Купить место
        </a>
        <button
          className="burger"
          aria-label="Меню"
          aria-expanded={open}
          onClick={() => menu(!open)}
        >
          <i />
          <i />
        </button>
      </header>
      <div className="intro">
        <div className="label">
          Очный семинар для родителей <time>30 января 2027</time>
        </div>
        <h1>
          «&#8202;Ладно, только
          <br />
          не ори&#8202;»
        </h1>
        <p>
          К чему приводит попустительство
          <br />и как вернуть границы
        </p>
      </div>
      <div className="selector">
        <div className="topics">
          {topics.map(([n], i) => (
            <button key={i} aria-pressed={i === active} onClick={() => set(i)}>
              {n}
            </button>
          ))}
        </div>
        <div className="teaser">
          <div key={active} className="fade" aria-live="polite">
            <div className="meta">
              <span>Родителям детей {topics[active][2]}</span>
            </div>
            <p>{topics[active][1]}</p>
          </div>
          <a href={"#part" + active} className="pill">
            Смотреть программу
          </a>
        </div>
      </div>
    </section>
  );
}
function Program() {
  const [current, update] = useState(0);
  useEffect(() => {
    const track = () => {
      let index = 0;
      program.forEach((_, i) => {
        if (
          document.getElementById("part" + i).getBoundingClientRect().top <
          innerHeight * 0.42
        )
          index = i;
      });
      update(index);
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, []);
  return (
    <section id="program" className="block">
      <div className="label">Программа семинара</div>
      <h2>Когда проще уступить, чем ещё раз сказать «нет»</h2>
      <p className="lead">
        Иногда мы говорим «ладно», потому что устали спорить. Что делать, если
        теперь каждое «нет» становится началом долгих переговоров?
      </p>
      <div className="reading">
        <aside>
          {program.map(([n], i) => (
            <a key={i} className={current === i ? "on" : ""} href={"#part" + i}>
              {n}
            </a>
          ))}
        </aside>
        <div>
          {program.map(([name, title, copy], i) => (
            <article key={i} id={"part" + i}>
              <div className="meta">
                {name} <span>Дети {topics[i][2]}</span>
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
              {i === 3 && (
                <dl>
                  {[
                    ["Попустительский", "«Ладно, приходи когда хочешь»."],
                    ["Авторитарный", "«В девять дома. Обсуждать нечего»."],
                    [
                      "Авторитетный",
                      "«Давай обсудим, как ты доберёшься домой и во сколько тебя ждать».",
                    ],
                  ].map(([a, b]) => (
                    <div key={a}>
                      <dt>{a}</dt>
                      <dd>{b}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Speakers() {
  return (
    <section className="block" id="speakers">
      <h2>Кто ведёт семинар</h2>
      <div className="duo">
        {speakers.map(([name, role, bio], i) => (
          <div className="person" key={name}>
            <div className="photo">
              <img alt={name} src={i ? sasha : nastya} />
            </div>
            <div className="story">
              <div className="age">
                {i ? "Подростки от 12 до 18 лет" : "Дети от 4 до 12 лет"}
              </div>
              <h3>
                {name.split(" ")[0]}
                <br />
                {name.split(" ")[1]}
              </h3>
              <div className="job">{role}</div>
              <p>{bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
function Venue() {
  const [front, set] = useState(false);
  return (
    <section className="block" id="venue">
      <div className="venueTitle">
        <h2>
          Встречаемся
          <br />
          вживую
        </h2>
        <p>В зале 50 мест</p>
        <div className="switch">
          <button aria-pressed={!front} onClick={() => set(false)}>
            Зал
          </button>
          <button aria-pressed={front} onClick={() => set(true)}>
            Сцена
          </button>
        </div>
      </div>
      <div className="wide">
        <img
          key={String(front)}
          className="fade"
          src={front ? stage : zaal}
          alt={front ? "Сцена" : "Зал семинара"}
        />
      </div>
    </section>
  );
}
function Buy() {
  const ref = useRef(null);
  if (event.paymentUrl)
    return (
      <a className="buy" href={event.paymentUrl}>
        Купить место
      </a>
    );
  return (
    <>
      <button className="buy" onClick={() => ref.current.showModal()}>
        Купить место
      </button>
      <dialog
        aria-labelledby="status"
        ref={ref}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div>
          <h3 id="status">Продажи ещё не открыты</h3>
          <p>
            Семинар пройдёт 30 января 2027 года. Когда организаторы откроют
            продажи, купить место можно будет здесь.
          </p>
          <form method="dialog">
            <button className="buy">Понятно</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
function Join() {
  return (
    <section id="join">
      <div className="when">
        Суббота, 30 января 2027 года{event.time && ", " + event.time}
      </div>
      <h2>«Ладно, только не ори»</h2>
      <p>Очный семинар для родителей детей от 4 до 18 лет</p>
      {event.address && <p>{event.address}</p>}
      {event.price && <strong>{event.price}</strong>}
      <Buy />
    </section>
  );
}
function App() {
  return (
    <>
      <main>
        <Hero />
        <Program />
        <Speakers />
        <details className="after">
          <summary>Что будет после семинара?</summary>
          <p>
            Ведущие расскажут о десятинедельном курсе для родителей. На нём
            можно продолжить работу над семейными правилами.
          </p>
        </details>
        <Venue />
        <Join />
      </main>
      <footer>
        <Brand bottom />
        <a href="#top">Наверх</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
