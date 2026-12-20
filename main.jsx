import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/onest";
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
    "Работает с детьми с 2018 года. Основала проект «Кроха спит». Выступает на международных конференциях по детскому сну и психологии.",
    "Как помочь ребёнку справиться с сильными чувствами, если одних слов уже мало?",
    "anastasia",
  ],
  [
    "Александра Изюменко",
    "Психолог",
    "Ведёт часть семинара о подростках. На примерах семейных конфликтов покажет разницу между попустительством, жёстким контролем и авторитетным воспитанием.",
    "Как дать подростку право спорить и при этом сохранить родительский авторитет?",
    "alexandra",
  ],
];
const nav = [
  ["program", "Программа"],
  ["speakers", "Ведущие"],
  ["venue", "Место встречи"],
];
function Arrow({ angle = 0 }) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      style={{ transform: "rotate(" + angle + "deg)" }}
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}
function Brand() {
  return (
    <a className="brand" href="#top">
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M19 36Q-1 35 1 15Q19 16 19 36M21 36Q21 18 39 15Q39 34 21 36M20 24Q7 12 20 1Q33 12 20 24" />
      </svg>
      Лоза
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
          Об участии <Arrow angle={45} />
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
          <i />
          30 января 2027 <span>·</span> Очный семинар
        </div>
        <h1>
          «Ладно, только
          <br />
          не ори»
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
              <span>0{active + 1} / 04</span>
            </div>
            <p>{topics[active][1]}</p>
          </div>
          <a href={"#part" + active} className="pill">
            К программе <Arrow angle={45} />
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
      <div className="label">
        <i />
        Программа семинара
      </div>
      <h2>Когда проще уступить</h2>
      <p className="lead">
        Иногда мы говорим «ладно», потому что устали спорить. Что делать, если
        теперь каждое «нет» становится началом долгих переговоров?
      </p>
      <div className="reading">
        <aside>
          {program.map(([n], i) => (
            <a key={i} className={current === i ? "on" : ""} href={"#part" + i}>
              <span>0{i + 1}</span>
              {n}
            </a>
          ))}
        </aside>
        <div>
          {program.map(([name, title, copy], i) => (
            <article key={i} id={"part" + i}>
              <div className="meta">
                {name} · {topics[i][2]}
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
function Slider({ venue = false }) {
  const [index, set] = useState(0),
    start = useRef(null);
  const total = venue ? 4 : 2,
    move = (d) => set((i) => (i + d + total) % total);
  const [name, role, bio, question, photo] = speakers[index % 2];
  const desc = ["Зал семинара", "Сцена", "Вид сбоку", "Вид из зала"][index];
  const controls = (
    <div className="controls">
      <span>
        0{index + 1} / 0{total}
      </span>
      {[-1, 1].map((d) => (
        <button
          key={d}
          onClick={() => move(d)}
          aria-label={
            (d < 0 ? "Назад" : "Вперёд") + (venue ? " — зал" : " — ведущие")
          }
        >
          <Arrow angle={d === 1 ? 0 : 180} />
        </button>
      ))}
    </div>
  );
  return (
    <section
      className="block"
      id={venue ? "venue" : "speakers"}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        let dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 65) move(dx < 0 ? 1 : -1);
      }}
    >
      {venue ? (
        <>
          <div className="label">
            <i />
            Место встречи
          </div>
          <div className="venueTitle">
            <h2>50 мест в зале</h2>
            {controls}
          </div>
          <img
            key={index}
            className="hall fade"
            alt={desc}
            loading="lazy"
            src={"./img/hall" + index + ".webp"}
          />
        </>
      ) : (
        <>
          <div className="profile">
            <div className="label">
              <i />
              Ведущие семинара
            </div>
            <div className="fade" key={name} aria-live="polite">
              <h2>{question}</h2>
              <h3>{name}</h3>
              <div className="role">{role}</div>
              <p>{bio}</p>
            </div>
            {controls}
          </div>
          <img
            key={photo}
            className="portrait fade"
            loading="lazy"
            alt={name}
            src={"./img/" + photo + ".webp"}
          />
        </>
      )}
    </section>
  );
}
function Join() {
  return (
    <section id="join" className="block">
      <div>
        <div className="label">
          <i />
          Очный семинар для родителей
        </div>
        <h2>
          30 января
          <br />
          2027 года
        </h2>
      </div>
      <div className="details">
        <h3>«Ладно, только не ори»</h3>
        <p>
          Суббота · {event.time || "Время уточняется"}
          <br />
          {event.address || "Адрес сообщим дополнительно"}
          <br />
          {event.price || "Стоимость объявим позже"}
        </p>
        {event.paymentUrl ? (
          <a className="pill" href={event.paymentUrl}>
            Купить билет <Arrow angle={-45} />
          </a>
        ) : (
          <>
            <a className="pill" href="./loza.ics" download>
              Сохранить дату <Arrow angle={90} />
            </a>
            <small>
              Запись ещё не открыта. Событие в календаре не бронирует место.
            </small>
          </>
        )}
      </div>
    </section>
  );
}
function App() {
  return (
    <>
      <main>
        <Hero />
        <Program />
        <Slider />
        <Slider venue />
        <section className="block next">
          <div className="label">
            <i />
            После встречи
          </div>
          <h2>От семинара к практике</h2>
          <p className="lead">
            Если захотите продолжить работу над семейными правилами, на встрече
            ведущие расскажут о курсе для родителей. Он длится 10 недель.
          </p>
        </section>
        <Join />
      </main>
      <footer>
        <Brand />
        <a href="#top">
          Наверх <Arrow angle={-90} />
        </a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
