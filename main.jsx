import scale from "./scale.svg";
import "@fontsource-variable/ysabeau";
import profiles from "./profiles.png";
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";

import logo from "./brand.webp";
import nastya from "./anastasia.webp";
import sasha from "./alexandra.webp";
import zaal from "./venue.webp";
import stage from "./stage.webp";
import "./style.css";

import { event } from "./event";

const topics = [
  ["Дети 4–12 лет", "Анастасия Хрунакова", "4–12 лет", 0],
  ["Подростки 12–18 лет", "Александра Изюменко", "12–18 лет", 5],
];
const rows = [
  // person: 0 = Хрунакова (4–12), 1 = Изюменко (12–18)
  [0, 0, "Сильные эмоции и границы", "«Я уже сказала, что понимаю его. А он всё равно кричит»", "Как выдерживать сильные эмоции ребёнка и при этом держать границы — где проходит грань между поддержкой и уступкой."],
  [1, 0, "Когда хватит проговаривать", "«Мы каждый раз называем его чувства, а лучше не становится»", "Когда пора перестать проговаривать эмоции и как учить ребёнка справляться с ними самостоятельно."],
  [2, 0, "Высокочувствительные дети", "«Он реагирует острее, чем другие дети»", "Что важно учитывать с высокочувствительными детьми в правилах, режиме и общении."],
  [3, 0, "Режим: сон и гаджеты", "«Ещё один мультик, и честно пойдём спать»", "Как выстроить режим сна, бодрствования и использования гаджетов."],
  [4, 0, "Ошибки родителей", "«Я стараюсь, но получается только хуже»", "Типичные ошибки родителей, которые разбираем на встрече."],
  [5, 1, "Хамство, прогулы, игнорирование правил", "«Он всё равно сделает по-своему. Зачем тогда спорить?»", "Откуда берутся проблемы и что родители могут изменить."],
  [6, 1, "Три стиля воспитания", "«Мне уже пятнадцать. Почему вы всё решаете за меня?»", "Попустительский, авторитарный и авторитетный — чем они отличаются в одной и той же ситуации."],
  [7, 1, "Родительская иерархия", "«Я уже взрослый, я сам решу»", "Какие решения остаются за взрослыми, а за что уже отвечает подросток."],
  [8, 1, "Правила и санкции", "«Запретить, разрешить или договориться?»", "Какие правила вводить и что делать, если подросток их нарушает."],
];
const notes = [
  "Выдержать чувства ребёнка и сохранить своё «нет»",
  "Как передать ребёнку ответственность за эмоции",
  "Правила и режим для особенно чувствительных",
  "О чём договориться до того, как пора ложиться спать",
  "Промахи, которые почти все повторяют",
  "Откуда проблемы и что меняют родители",
  "Одна ситуация — три разных ответа",
  "Кто за что отвечает в семье с подростком",
  "Правила работают, если за ними есть следствие",
];
const program = rows;
const speakers = [
  [
    "Анастасия Хрунакова",
    "Врач-психиатр, детский психолог",
    "С 2018 года работает с детьми. Основала «Кроха спит», помогла более 6 000 семей. На встрече разберёт, как поддержать ребёнка в момент сильных эмоций и сохранить границы.",
  ],
  [
    "Александра Изюменко",
    "Клинический психолог, подростковый психолог, аддиктолог",
    "В практике с 2019 года. Работает с самыми сложными случаями: зависимости, РПП, расстройства поведения и личности у подростков. Помогает семьям в кризисе восстановить родительскую иерархию. Основатель клуба «Лоза» для родителей трудных подростков. Автор пяти курсов и ещё не изданной книги. Ведущая подкаста «Изюм: психология против шерсти». Выступает как эксперт на Первом канале, НТВ и в Национальной службе новостей (НСН). Блогер, около 100 000 подписчиков на всех площадках суммарно.",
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
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  useEffect(() => {
    const close = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <section id="top" className="print">
      <div className="sheet">
        <div className="cut" aria-hidden="true">
          <svg viewBox="0 0 1400 1400" preserveAspectRatio="xMaxYMax meet">
            <defs>
              <filter id="paperWhite" colorInterpolationFilters="sRGB">
                <feComponentTransfer>
                  <feFuncR type="linear" slope="1.08" intercept="-0.04" />
                  <feFuncG type="linear" slope="1.08" intercept="-0.04" />
                  <feFuncB type="linear" slope="1.08" intercept="-0.04" />
                </feComponentTransfer>
              </filter>
              <clipPath id="teen">
                <rect width="510" height="770" />
              </clipPath>
              <clipPath id="mother">
                <rect x="540" width="582" height="1402" />
              </clipPath>
              <mask
                id="cutout"
                maskUnits="userSpaceOnUse"
                x="-3000"
                y="-3000"
                width="4400"
                height="4400"
              >
                <rect
                  x="-3000"
                  y="-3000"
                  width="4400"
                  height="4400"
                  fill="white"
                />
                <g transform="translate(175 305) scale(.79)">
                  <image
                    filter="url(#paperWhite)"
                    clipPath="url(#teen)"
                    href={profiles}
                    width="1122"
                    height="1402"
                  />
                  <path
                    fill="black"
                    d="M12 357 Q-39 338 -70 402 Q-93 440 -85 476 Q-105 450 -79 399 Q-119 438 -106 520 Q-125 578 -89 622 Q-98 618 -106 599 Q-95 659 17 701 L31 390 Z M64 747 C76 814 70 868 16 902 C-84 965 -88 1004 -94 1125 L-105 1420 H414 C403 1331 419 1125 365 1021 C329 951 249 932 244 879 Q241 774 276 748 L211 708 L90 707 Z"
                  />
                </g>
                <image
                  filter="url(#paperWhite)"
                  x="0"
                  y="0"
                  clipPath="url(#mother)"
                  transform="translate(350 0)"
                  href={profiles}
                  width="1122"
                  height="1402"
                />
              </mask>
            </defs>
            <rect
              x="-3000"
              y="-3000"
              width="4400"
              height="4400"
              fill="#fffefa"
              mask="url(#cutout)"
            />
          </svg>
        </div>
        <header>
          <Brand />
          <button
            ref={btn}
            className="navbtn"
            aria-expanded={open}
            aria-controls="sections"
            onClick={() => setOpen(!open)}
          >
            {open ? "Закрыть" : "Меню"}
          </button>
          <nav id="sections" hidden={!open}>
            {nav.map(([id, n]) => (
              <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
                {n}
              </a>
            ))}
            <a href="#join" onClick={() => setOpen(false)}>
              Участие
            </a>
          </nav>
        </header>
        <div className="headline">
          <h1>
            Ладно,
            <br />
            только{" "}
            <br />
            не ори
          </h1>
          <time dateTime="2027-01-30">30 января 2027</time>
          <p>
            К чему приводит попустительство
            <br />и как вернуть границы
          </p>
        </div>
        <div className="cta">
          <a href="#join">Купить место</a>
          <a href="#program">Программа</a>
        </div>
        <div className="format">Очный семинар для родителей</div>
      </div>
    </section>
  );
}
function Program() {
  const [filter, choose] = useState(0);
  const [expanded, toggle] = useState(null);
  useEffect(() => {
    function follow() {
      const m = location.hash.match(/^#part([0-8])$/);
      if (!m) return;
      choose(0);
      toggle(+m[1]);
      requestAnimationFrame(() =>
        document
          .getElementById("part" + m[1])
          ?.scrollIntoView({ block: "start" }),
      );
    }
    function jump(e) {
      if (e.target.closest?.('a[href^="#part"]')?.hash === location.hash)
        follow();
    }
    follow();
    window.addEventListener("hashchange", follow);
    document.addEventListener("click", jump);
    return () => {
      window.removeEventListener("hashchange", follow);
      document.removeEventListener("click", jump);
    };
  }, []);
  const categories = ["Все темы", "4–12 лет", "12–18 лет"];
  const group = (id) => (id < 5 ? 1 : 2);
  const list = rows.filter(([id]) => !filter || group(id) === filter);
  return (
    <section id="program" className="block">
      <div className="programIntro">
        <img
          className="art"
          src={scale}
          alt=""
        />
        <div className="programTitle">
          <h2>Программа семинара</h2>
          <p>
            Что сказать после «нет», если ребёнок продолжает спорить? Разберём
            ситуации из жизни семей с детьми от 4 до 18 лет.
          </p>
          <a href="#speakers" className="hosts">
            <img src={nastya} alt="" />
            <img src={sasha} alt="" />
            <span>
              Анастасия Хрунакова
              <br />и Александра Изюменко
            </span>
          </a>
        </div>
      </div>
      <div className="filters" role="group" aria-label="Фильтр по возрасту">
        {categories.map((t, i) => (
          <button
            key={i}
            aria-pressed={filter === i}
            onClick={() => {
              choose(i);
              toggle(null);
            }}
          >
            {t}
            <small>
              {i ? rows.filter(([id]) => group(id) === i).length : rows.length}
            </small>
          </button>
        ))}
        <span aria-live="polite">
          {list.length}{" "}
          {list.length === 1 ? "тема" : list.length < 5 ? "темы" : "тем"}
        </span>
      </div>
      <div className="agenda" key={filter}>
        {list.map(([id, person, title, q, desc]) => (
          <div className="item fade" key={id} id={"part" + id}>
            <button
              className="row"
              aria-expanded={expanded === id}
              aria-controls={"answer" + id}
              onClick={() => toggle(expanded === id ? null : id)}
            >
              <span className="groupAge">
                {person ? "12–18 лет" : "4–12 лет"}
                <span>{person ? "подростки" : "дети"}</span>
              </span>
              <span className="subject">
                {title}
                <span>{notes[id]}</span>
              </span>
              <span className="author">
                <img src={person ? sasha : nastya} alt="" />
                {speakers[person][0]}
              </span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M2 10H18" />
                {expanded !== id && <path d="M10 2V18" />}
              </svg>
            </button>
            <div hidden={expanded !== id} id={"answer" + id} className="answer">
              <h3>{q}</h3>
              <p>{desc}</p>
              {id === 6 && (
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
            </div>
          </div>
        ))}
        <p className="programOutro">
          В конце расскажем о 10-недельном курсе для родителей, где можно
          разобрать свою ситуацию и применить эти шаги дома.
        </p>
      </div>
    </section>
  );
}
function Speakers() {
  return (
    <section className="block" id="speakers">
      <h2>Ведущие</h2>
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
        <h2>Зал на 50 мест</h2>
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
const LEADS_API = "https://api.lozapsy.help/api/seminar-leads";
function TicketForm({ kind, url, onClose }) {
  const ref = useRef(null);
  const [sending, setSending] = useState(false);
  const [paid, setPaid] = useState(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  const offline = kind === "offline";
  async function submit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    setSending(true);
    try {
      const r = await fetch(LEADS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          name: fd.get("name")?.trim() || undefined,
          email: fd.get("email")?.trim(),
          phone: fd.get("phone")?.trim() || undefined,
        }),
      });
      const data = r.ok ? await r.json() : {};
      if (data.mockPaid) return setPaid(data); // тестовый режим: без Продаамуса
      const params = new URLSearchParams();
      if (data.id) params.set("customer_extra", `lead:${data.id}`);
      params.set("urlSuccess", `${window.location.origin}/?paid=1`);
      window.location.href = `${url}?${params}`;
    } catch {
      window.location.href = url; // продажа важнее заявки
    }
  }
  if (paid)
    return (
      <dialog ref={ref} onClose={onClose}>
        <div>
          <h3>Оплата прошла</h3>
          <p>
            Письмо с деталями отправлено на вашу почту — если его не видно,
            проверьте «Промоакции» и «Спам».
          </p>
          <form method="dialog">
            <button className="buy">Понятно</button>
          </form>
        </div>
      </dialog>
    );
  return (
    <dialog
      ref={ref}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      onClose={onClose}
    >
      <div>
        <h3>{offline ? "Очное участие" : "Онлайн-участие"}</h3>
        <p>
          Оставьте контакт — после оплаты мы пришлём письмо с деталями
          участия.
        </p>
        <p className="formNote">
          Проверьте папки «Промоакции» и «Спам», если письма не видно во
          входящих.
        </p>
        <form className="buyForm" onSubmit={submit}>
          {offline && <input name="name" required autoComplete="name" placeholder="ФИО" />}
          <input name="email" type="email" required autoComplete="email" placeholder="Email" />
          {offline && <input name="phone" type="tel" autoComplete="tel" placeholder="Телефон (необязательно)" />}
          <button className="buy" disabled={sending}>
            {sending ? "Секунду…" : "Перейти к оплате"}
          </button>
        </form>
      </div>
    </dialog>
  );
}
function PaidScreen() {
  const ref = useRef(null);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("paid")) {
      ref.current?.showModal();
    }
  }, []);
  return (
    <dialog ref={ref} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div>
        <h3>Оплата прошла</h3>
        <p>
          Спасибо! Письмо с деталями участия уже летит на вашу почту — если
          его не видно, проверьте «Промоакции» и «Спам».
        </p>
        <form method="dialog">
          <button className="buy">Понятно</button>
        </form>
      </div>
    </dialog>
  );
}
function Buy() {
  const [kind, setKind] = useState(null);
  if (event.offlineUrl || event.onlineUrl)
    return (
      <div className="buyOptions">
        {event.offlineUrl && (
          <button type="button" className="buyOption buyPrimary" onClick={() => setKind("offline")}>
            <span className="buyContent"><b>Очное участие</b><span>{event.offlineSeats} мест в зале</span></span>
            <span className="buyAction"><span className="buyPrice">{event.offlinePrice}</span><svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true"><path d="M1 1L7 7L1 13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
          </button>
        )}
        {event.onlineUrl && (
          <button type="button" className="buyOption buySecondary" onClick={() => setKind("online")}>
            <span className="buyContent"><b>Онлайн-участие</b><span>{event.onlineSeats} мест · трансляция</span></span>
            <span className="buyAction"><span className="buyPrice">{event.onlinePrice}</span><svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true"><path d="M1 1L7 7L1 13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
          </button>
        )}
        {kind === "offline" && (
          <TicketForm kind="offline" url={event.offlineUrl} onClose={() => setKind(null)} />
        )}
        {kind === "online" && (
          <TicketForm kind="online" url={event.onlineUrl} onClose={() => setKind(null)} />
        )}
        <PaidScreen />
      </div>
    );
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
      <h2>Участие в семинаре</h2>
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
          <summary>Курс для родителей после встречи</summary>
          <p>
            Ведущие расскажут о десятинедельном курсе для родителей. На нём
            можно продолжить работу над семейными правилами.
          </p>
        </details>
        <Venue />
        <Join />
      </main>
      <footer>
        <div className="footMain">
          <div className="footBrand">
            <Brand bottom />
            <p>Психологический клуб «Лоза»</p>
            <a
              className="clubLink"
              href="https://lozapsy.help/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Перейти в клуб
            </a>
          </div>
          <div>
            <h3>Семинар</h3>
            {nav.map(([id, n]) => (
              <a href={"#" + id} key={id}>
                {n}
              </a>
            ))}
            <a href="#join">Купить место</a>
          </div>
          <div>
            <h3>Темы встречи</h3>
            {topics.map(([title, , , part], i) => (
              <a key={i} href={"#part" + part}>
                {title}
              </a>
            ))}
          </div>
        </div>
        <div className="base">
          <span>© Лоза, 2027</span>
          <a href="#top">Наверх</a>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
