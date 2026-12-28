import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import Philosophy from "./Philosophy.jsx";
import Consequences from "./Consequences.jsx";
import { Analytics } from '@vercel/analytics/react';

const stages = [
  {
    label: "RAW MATERIAL",
    title: "अधूरी जानकारी",
    detail: "एक घटना, आधा संदर्भ।"
  },
  {
    label: "PROCESSING",
    title: "संदर्भ बदलना",
    detail: "अनुमान को तथ्य की तरह पेश करना।"
  },
  {
    label: "DISTRIBUTION",
    title: "बार-बार दोहराना",
    detail: "एक ही कहानी, कई आवाज़ें।"
  },
  {
    label: "QUALITY CHECK",
    title: "प्रमाण कहाँ है?",
    detail: "लोकप्रियता प्रमाण नहीं है।"
  }
];

const example = [
  {
    label: "OBSERVATION",
    title: "एक व्यक्ति सामान खरीदने गया।",
    description: "यह सिर्फ एक सामान्य घटना है। इससे उसके चरित्र या इरादे के बारे में कोई निष्कर्ष नहीं निकलता।"
  },
  {
    label: "ASSUMPTION",
    title: "उसके जाने के पीछे ज़रूर कोई और वजह होगी।",
    description: "अनुमान को प्रमाण की तरह इस्तेमाल करना तर्क की पहली गलती है।"
  },
  {
    label: "SELECTIVE CONTEXT",
    title: "घटना का वास्तविक संदर्भ हटा दिया गया।",
    description: "जरूरी संदर्भ हटाकर एक वास्तविक घटना को भी भ्रामक तरीके से प्रस्तुत किया जा सकता है।"
  },
  {
    label: "AMPLIFICATION",
    title: "एक ही बात को बार-बार दोहराया गया।",
    description: "दस लोग एक ही अपुष्ट स्रोत से बात सुनें, तो दस स्वतंत्र प्रमाण नहीं बन जाते।"
  },
  {
    label: "FALSE CERTAINTY",
    title: "कहानी इतनी परिचित हो गई कि उसे सच मान लिया गया।",
    description: "परिचित लगना और सत्य होना अलग-अलग बातें हैं।"
  },
  {
    label: "REALITY CHECK",
    title: "प्रमाण के बिना फैसला नहीं।",
    description: "क्या देखा गया? क्या अनुमान लगाया गया? क्या स्वतंत्र पुष्टि हुई? इन सवालों के बिना निष्कर्ष निकालना उचित नहीं है।"
  }
];

const principles = [
  {
    title: "THE DISTORTION OF CONTEXT",
    hindi: "आधी सच्चाई, पूरा भ्रम",
    body: "हर झूठ के लिए घटना गढ़ने की आवश्यकता नहीं होती। कभी-कभी एक वास्तविक घटना को उसके संदर्भ से अलग करना ही पर्याप्त होता है। तथ्य वही रहता है, लेकिन उसकी व्याख्या बदल जाती है। किसी की सामान्य गतिविधि को उसके चरित्र का प्रमाण बताना तर्क नहीं, भ्रामक निष्कर्ष है।"
  },
  {
    title: "THE ILLUSION OF CONSENSUS",
    hindi: "भीड़ प्रमाण नहीं है",
    body: "अगर एक अपुष्ट बात दस लोगों तक पहुँची और सभी ने उसे दोहराया, तो स्रोत अब भी एक हो सकता है। आवाज़ों की संख्या बढ़ी है, प्रमाणों की संख्या नहीं। सुनी-सुनाई बातों की लोकप्रियता को सत्य का प्रमाण मानना स्वतंत्र सोच का विकल्प नहीं है।"
  },
  {
    title: "THE BURDEN OF PROOF",
    hindi: "आरोप लगाने वाले की ज़िम्मेदारी",
    body: "किसी व्यक्ति की शिक्षा, संघर्ष, प्रतिभा, बुद्धिमत्ता और चरित्र का मूल्यांकन उसकी सामान्य गतिविधियों की मनगढ़ंत व्याख्या के आधार पर नहीं किया जा सकता। किसी पर आरोप लगाना आसान है, लेकिन उसके समर्थन में विश्वसनीय प्रमाण प्रस्तुत करना कठिन। जो दावा करता है, उसे उसका प्रमाण भी देना चाहिए।"
  },
  {
    title: "INTELLECTUAL ACCOUNTABILITY",
    hindi: "गलत साबित होने पर क्या?",
    body: "ईमानदार सोच की पहचान केवल आत्मविश्वास से नहीं होती। उसकी पहचान इस बात से भी होती है कि नए प्रमाण सामने आने पर कोई व्यक्ति अपना निष्कर्ष बदलने के लिए तैयार है या नहीं। हर जानकारी को पहले से तय कहानी में फिट करना स्वतंत्र निर्णय नहीं है।"
  }
];

const checks = [
  "क्या मूल स्रोत और उसका पूरा संदर्भ उपलब्ध है?",
  "क्या तथ्य और अनुमान अलग-अलग बताए गए हैं?",
  "क्या स्वतंत्र स्रोत से पुष्टि हुई है?",
  "क्या प्रभावित व्यक्ति की बात भी सुनी गई है?"
];

function Header() {
  const [progress, setProgress] = useState(0);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("pf-theme") === "light"
      ? "light"
      : "dark";
  });

  useEffect(() => {
    const update = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;

      setProgress(Math.min(100, Math.max(0, percentage)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("pf-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <header className="header">
      <div
        className="progress"
        style={{ width: `${progress}%` }}
      />

      <a className="brand" href="#top">
        <i />
        PF <span>/ EDITORIAL</span>
      </a>

      <nav>
        <a href="#factory">The factory</a>
        <a href="#reality">Reality check</a>
        <a href="#philosophy">Philosophy</a>
        <a href="#consequences">Consequences</a>
      </nav>

      <div className="header-actions">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={
            theme === "dark"
              ? "Switch to light theme"
              : "Switch to dark theme"
          }
          title={
            theme === "dark" ? "Light mode" : "Dark mode"
          }
        >
          {theme === "dark" ? "☀" : "☾"}
        </button>

        <div className="reading-percentage">
          {Math.floor(progress)}% <span>READ</span>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <>
      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span />
            AN EDITORIAL ON MISINFORMATION
          </div>

          <h1>
            THE
            <br />
            PROPAGANDA
            <br />
            <em>FACTORY.</em>
          </h1>

          <p className="tagline">
            Zero evidence. Unlimited confidence.
          </p>

          <p className="hindi">
            अफ़वाह की लोकप्रियता उसे सत्य नहीं बना देती।
          </p>

          <a className="cta" href="#factory">
            Explore the factory
          </a>
        </div>

        <div
          className="poster"
          aria-label="An abstract illustration of repeated rumours"
        >
          <div className="poster-paper">
            <span>THE DAILY RUMOUR</span>

            <b>
              TRUST
              <br />
              ME,
              <br />
              BRO.
            </b>

            <div className="paper-lines" />
            <div className="paper-lines short" />
            <div className="stamp">UNVERIFIED</div>
            <div className="paper-lines" />
          </div>

          <div className="poster-caption">
            SATIRE / NOT A REAL NEWS REPORT
          </div>
        </div>
      </section>

      <div className="ticker">
        <div>
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i}>
              REPETITION IS NOT EVIDENCE
              <b>✦</b>
              FACTS ARE NOT OPTIONAL
              <b>✦</b>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

function Factory() {
  return (
    <section className="section shell" id="factory">
      <div className="eyebrow">THE PRODUCTION LINE</div>

      <h2>अफ़वाहों का उद्योग</h2>

      <p className="intro">
        जब कल्पना को खबर की तरह पेश किया जाता है, तो सच और झूठ
        का फर्क मिटने लगता है।
      </p>

      <div className="stages">
        {stages.map((item, i) => (
          <article key={item.label} className="stage">
            <span className="stage-index">0{i + 1}</span>
            <div className="eyebrow">{item.label}</div>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Reality() {
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState([]);

  return (
    <section className="section shell" id="reality">
      <div className="eyebrow">THE REALITY CHECK</div>

      <h2>Where is the evidence?</h2>

      <p className="intro">
        किसी घटना का होना और उस घटना के बारे में बताई गई कहानी का
        सच होना — दोनों अलग बातें हैं। निष्कर्ष निकालने से पहले तथ्य,
        संदर्भ और प्रमाण को अलग-अलग परखना ज़रूरी है।
      </p>

      <div className="reality-lead">
        <span>OBSERVATION ≠ INTERPRETATION</span>

        <strong>
          एक घटना को देख लेना,
          <br />
          किसी के इरादे को जान लेना नहीं है।
        </strong>
      </div>

      <div className="principles">
        {principles.map((item) => (
          <article className="principle" key={item.title}>
            <div className="eyebrow">{item.title}</div>
            <h3>{item.hindi}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>

      <div className="reality-subhead">
        <div className="eyebrow">ANATOMY OF A RUMOUR</div>

        <h3>एक सामान्य घटना, छह चरण।</h3>

        <p>
          एक काल्पनिक उदाहरण में देखिए कैसे एक सामान्य घटना
          धीरे-धीरे एक अपुष्ट कहानी में बदल सकती है।
        </p>
      </div>

      <div className="simulation">
        <div className="simulation-header">
          <span>ILLUSTRATIVE EXAMPLE</span>
          <span>
            STEP {step + 1} / {example.length}
          </span>
        </div>

        <div className="steps" aria-hidden="true">
          {example.map((_, i) => (
            <span
              key={i}
              className={i <= step ? "active" : ""}
            />
          ))}
        </div>

        <div className="sim-content" aria-live="polite">
          <div className="eyebrow">
            {example[step].label}
          </div>

          <h3>{example[step].title}</h3>

          <p>{example[step].description}</p>
        </div>

        <div className="sim-actions">
          <button
            className="outline"
            disabled={step === 0}
            onClick={() => setStep((prev) => prev - 1)}
          >
            Previous
          </button>

          <button
            onClick={() =>
              setStep((prev) =>
                prev === example.length - 1 ? 0 : prev + 1
              )
            }
          >
            {step === example.length - 1
              ? "Restart"
              : "Next step"}
          </button>
        </div>
      </div>

      <div className="evidence-check">
        <div className="eyebrow">
          BEFORE YOU BELIEVE A CLAIM
        </div>

        <h3>प्रमाण की कसौटी</h3>

        <p>
          किसी दावे पर विश्वास करने से पहले इन सवालों की जाँच करें।
        </p>

        {checks.map((question, i) => (
          <label className="evidence-item" key={i}>
            <input
              type="checkbox"
              checked={checked.includes(i)}
              onChange={() =>
                setChecked((prev) =>
                  prev.includes(i)
                    ? prev.filter((n) => n !== i)
                    : [...prev, i]
                )
              }
            />

            <span>{question}</span>
          </label>
        ))}

        <div className="evidence-result" aria-live="polite">
          {checked.length === checks.length
            ? "सभी बिंदुओं की जाँच दर्ज है। निष्कर्ष अब भी प्रमाण की विश्वसनीयता पर निर्भर करता है।"
            : `जाँच के ${checked.length} / ${checks.length} बिंदु दर्ज हैं।`}
        </div>
      </div>

      <blockquote className="reality-quote">
        अगर किसी कहानी की ताकत प्रमाण में नहीं, बल्कि उसे कितनी बार
        दोहराया गया है इसमें है, तो उस कहानी पर विश्वास करने से पहले
        सवाल करना चाहिए।
      </blockquote>
    </section>
  );
}

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <Factory />

        <section className="manifesto shell">
          <div className="eyebrow">THE ILLUSION</div>

          <h2>
            आत्मविश्वास <em>≠</em> बुद्धिमत्ता
          </h2>

          <p>
            बेहिसाब आत्मविश्वास के साथ बोली गई बकवास भी बकवास
            ही रहती है। आवाज़ ऊँची होने से तर्क मजबूत नहीं हो जाता।
          </p>
        </section>

        <section className="section shell harm">
          <div className="eyebrow">SOCIAL DAMAGE</div>

          <h2>विश्वास का पतन</h2>

          <p>
            दीमक लकड़ी को खोखला करती है और अफ़वाहें समाज के
            आपसी विश्वास को। सामान्य घटनाओं को विवादास्पद बनाना
            कोई बौद्धिक उपलब्धि नहीं है।
          </p>

          <blockquote>
            झूठ की लोकप्रियता उसे सत्य नहीं बना देती।
          </blockquote>
        </section>

        <Reality />
        <Philosophy />
        <Consequences />

        <section className="final shell">
          <div className="eyebrow">THE FINAL WORD</div>

          <h2>
            Gossip is not an achievement.
            <br />
            <em>Propaganda is not truth.</em>
          </h2>

          <p>
            किसी दावे को स्वीकार करने से पहले उसका स्रोत,
            संदर्भ और प्रमाण देखिए।
          </p>
        </section>
        <section className="shell" id="conclusion">
          <div className="philosophy-conclusion">
            <div className="eyebrow">THE CONCLUSION</div>

            <h2>
              Think independently.
              <br />
              Question responsibly.
              <br />
              <span>Demand evidence.</span>
            </h2>

            <p>
              Repetition is not evidence. Popularity is not truth.
              Confidence is not intelligence. And public opinion
              is not a substitute for independent judgment.
            </p>
          </div>
        </section>
        <div className="author-credit shell">
          <div className="eyebrow">AUTHOR</div>
          <h3>Diwakar Kumar (NIT Rourkela)</h3>
        </div>
      </main>

      <footer className="shell">
        <b>PF / THE PROPAGANDA FACTORY</b>
        <span>General satire about misinformation.</span>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <>
    <App />
    <Analytics />
  </>
);