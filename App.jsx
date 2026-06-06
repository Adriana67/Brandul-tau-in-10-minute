import { useState, useEffect } from "react";

// ─── BRAND COLORS ────────────────────────────────────────────
const B = {
  terracotta: "#D78B52",
  navy: "#2E417E",
  greige: "#D3CECA",
  dustyBlue: "#A8B6D6",
  red: "#C90719",
  navyDark: "#1E2D5A",
  navyDeep: "#111827",
  cream: "#F5F1EE",
  text: "#1E2D5A",
  textLight: "#6B7A9A",
};

const ML_API_KEY = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiI0IiwianRpIjoiZDEzNDUzODkwYjM0MWFlMTAwNDliNTA0NDQ1OWM0OTU4MmViMDU4ODljMmJhZDc0YTYzYmYwYWJlMDAxYWI3MzIwNTI1NzY1NzU5YmM0OTUiLCJpYXQiOjE3ODA3NDIxNzEuMzg3NTkxLCJuYmYiOjE3ODA3NDIxNzEuMzg3NTk0LCJleHAiOjQ5MzY0MTU3NzEuMzgzOTEyLCJzdWIiOiIxNjc0OSIsInNjb3BlcyI6W119.M2FI5bQtFriC7LNq_PUw-DnENIcfZwEpqyFVsrHNj6RkjxqjOQP-lszcK9CipCX8EkzRbWQ1-JYspQIcaiimxrlKW4S-R9YIjs6g6ZQE1Yb6RRFdm8zfTkfzEghlapAVMJ2qkzCs3D2C1J6lTZGj68Wt42oqPOrSzzcOD63lDsZI6t97nLsVBRtXqryR143gRbwMVO02bQ9CGFf0rfkG-pxZWUQdx1z7WiA5J66j6dUOgcbR0rp0LqVTwJioh1bUzBPFnhGVwy2Ic0pGGChwnomhzTcNNyV-5nT0GA1XojAVIO_4mw4cI8snux0OQgB43CvlKGsNLI9zMwHGQRPoORS6YFx55C63jm9pihtmhybhGCCWv7rguCtpa2yadRGojSvWiev3MBDt8QCj8dYrGY6ZBwgqCVa_ve2LXk5bUiv3C26gaoqFwg5VDStqy9YBX4A8k5k0YBq2F2FBfHuh7MNXdzu6hW_waLxxctm8MbgCBXQiQ0argzKQPkyi55RG9hwG1lKnN9gD6b1pFB-V6FirWGKiUIhfUEZRoxM2noeuCCliopnYfId7tCAFSln0H21sdQVfGD7Bhn60RYbMbY8bB7qpyzfei9uj4w4C8XwB2o0lKQyh5YikJbcrM-REU87udwb9ffkkb-4y1BYOPEw02y9afrK4qYROkjcC3MU";
const ML_GROUP_ID = "189518201670862005";
const WHATSAPP_URL = "https://wa.me/40745398408"; // ← înlocuiești cu numărul tău

async function subscribeToMailerlite(name, email) {
  const firstName = name.trim().split(" ")[0];
  const lastName = name.trim().split(" ").slice(1).join(" ") || "";
  const payload = {
    email: email.trim(),
    fields: { name: firstName, last_name: lastName },
    groups: [ML_GROUP_ID]
  };
  try {
    const res = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + ML_API_KEY },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok && res.status !== 409) { // 409 = already exists, that's fine
      console.error("Mailerlite error:", data);
    }
  } catch (e) {
    console.error("Mailerlite network error:", e);
  }
}

const STAGES = [
  {
    id: "nisa", title: "NIȘA TA", subtitle: "Cine ești tu pentru cine?", color: B.terracotta, icon: "◈",
    cards: [
      { id: "n1", front: "Cu cine îți place cel mai mult să lucrezi?", hint: "Gândește-te la clientul care te-a energizat cel mai tare", placeholder: "Ex: coaches și terapeuți care știu că sunt buni dar nu îi găsește nimeni..." },
      { id: "n2", front: "Ce problemă specifică rezolvi pentru ei?", hint: "Nu mai mult de un lucru — unul singur, concret", placeholder: "Ex: nu știu cum să comunice valoarea lor ca să atragă clienții potriviți..." },
      { id: "n3", front: "De ce TU? Ce experiență sau poveste te face unic/ă?", hint: "Povestea ta este cel mai puternic argument de autoritate", placeholder: "Ex: am construit sisteme de business pentru zeci de profesioniști și știu ce funcționează..." },
    ],
  },
  {
    id: "avatar", title: "AVATARUL TĂU", subtitle: "Cine este el/ea cu adevărat?", color: B.navy, icon: "◉",
    cards: [
      { id: "a1", front: "Ce își spune avatarul tău în oglindă dimineața?", hint: "Frică, îndoială, speranță — vocea lui interioară", placeholder: "Ex: \"Știu că sunt bun, dar de ce nu mă găsește nimeni?\"" },
      { id: "a2", front: "Ce nu funcționează în viața lui acum?", hint: "Frustrările zilnice, nu problemele abstracte", placeholder: "Ex: are clienți din recomandări dar nu știe cum să atragă alții noi..." },
      { id: "a3", front: "Cum arată viața lui DUPĂ ce lucrează cu tine?", hint: "Transformarea concretă — ce simte, ce face diferit, ce are acum", placeholder: "Ex: are un brand clar, un mesaj autentic și clienți care îl caută..." },
    ],
  },
  {
    id: "brand", title: "BRANDUL TĂU", subtitle: "Ce spune lumea despre tine când nu ești în cameră?", color: B.dustyBlue, icon: "◇",
    cards: [
      { id: "b1", front: "Dacă brandul tău ar fi o persoană, cum ar arăta?", hint: "Energie, caracter, stil — nu ocupație", placeholder: "Ex: un mentor direct și cald care îți spune adevărul fără să te judece..." },
      { id: "b2", front: "Care sunt 3 cuvinte pe care clienții tăi le folosesc când te recomandă?", hint: "Nu ce VREI să spună — ce spun EI de fapt", placeholder: "Ex: autentic, pragmatic, transformator..." },
      { id: "b3", front: "Ce NU ești tu? Ce te diferențiază clar de ceilalți?", hint: "Granițele brandului sunt la fel de importante ca valorile lui", placeholder: "Ex: nu sunt despre viralitate sau tactici — sunt despre mesaj autentic și sistem..." },
    ],
  },
  {
    id: "mesaj", title: "MESAJUL TĂU", subtitle: "Ce spui ca să fie auzit?", color: B.terracotta, icon: "◎",
    cards: [
      { id: "m1", front: "Completează: \"Ajut [CINE] să [TRANSFORMARE] fără [TEMERE]\"", hint: "Acesta este scheletul mesajului tău de poziționare", placeholder: "Ex: Ajut coachii să treacă de la recomandări la un brand care atrage clienți fără tactici de vânzare..." },
      { id: "m2", front: "Care este cea mai mare minciună pe care o crede avatarul tău?", hint: "Contrazicând această credință, devii relevant și necesar", placeholder: "Ex: că trebuie să fie pe toate platformele ca să fie vizibil..." },
      { id: "m3", front: "Ce trebuie să înțeleagă avatarul tău ca să te urmeze?", hint: "Aceasta este tema centrală a conținutului tău", placeholder: "Ex: că un brand clar și un mesaj autentic valorează mai mult decât 10.000 de urmăritori..." },
    ],
  },
  {
    id: "promisiune", title: "PROMISIUNEA TA", subtitle: "Ce garantezi cu prezența ta?", color: B.navy, icon: "✦",
    cards: [
      { id: "p1", front: "Ce se schimbă garantat dacă cineva lucrează cu tine?", hint: "Fii specific și curajos — vag nu vinde", placeholder: "Ex: în 90 de zile au un brand clar, un mesaj care rezonează și primii clienți atrași natural..." },
      { id: "p2", front: "Care este tagline-ul tău? 5-8 cuvinte care surprind totul.", hint: "Simplu. Memorabil. Adevărat pentru tine.", placeholder: "Ex: \"Brandul tău autentic. Clienții potriviți. Libertatea ta.\"" },
      { id: "p3", front: "Cum explici în 2 propoziții ce faci?", hint: "Elevator pitch — clar, cald, concret", placeholder: "Ex: Ajut coaches și terapeuți să construiască un brand clar care atrage clienții potriviți în mod natural..." },
    ],
  },
];

const TOTAL_CARDS = STAGES.reduce((acc, s) => acc + s.cards.length, 0);
const ACCESS_KEY = "brandgame_first_access";
const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

const normalizeText = (text) => text.toLowerCase()
  .replace(/[șş]/g, "s").replace(/[țţ]/g, "t").replace(/[ăâ]/g, "a").replace(/[î]/g, "i")
  .replace(/[^a-z0-9\s]/g, "").trim();

const isBlankOrDontKnow = (text) => {
  if (!text || !text.trim()) return true;
  const t = normalizeText(text.trim());
  if (t.length <= 2) return true;
  return ["nu stiu", "nu stiu ce sa scriu", "nu stiu ce sa raspund", "habar nu am", "n am idee", "nu am idee", "ns"].some(k => t === k);
};

async function callClaude(question, userAnswer, previousAnswers) {
  const contextParts = Object.entries(previousAnswers).filter(e => e[1]).map(e => "• " + e[0] + ": " + e[1]);
  const contextStr = contextParts.join("\n");
  const isBlank = isBlankOrDontKnow(userAnswer);
  let userMsg = "Esti un consultant de brand pentru coaches si terapeuti. Raspunde in romana, max 150 cuvinte, nu repeta intrebarea, fii concret si cald.\n\n";
  userMsg += "Intrebarea: " + question + "\n\n";
  if (isBlank) {
    userMsg += "Utilizatorul nu stie ce sa raspunda. Propune 3 variante concrete si specifice, numerotate 1. 2. 3.";
  } else {
    userMsg += "Raspunsul utilizatorului: " + userAnswer + "\n\nRafineaza sau imbunatateste. Daca e bun, confirma si propune o singura imbunatatire.";
  }
  if (contextStr) userMsg += "\n\nContext raspunsuri anterioare:\n" + contextStr;

  const payload = { model: "claude-sonnet-4-5", max_tokens: 1000, messages: [{ role: "user", content: userMsg }] };
  let res;
  try { res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }); }
  catch (e) { throw new Error("Eroare de rețea. Verifică conexiunea și încearcă din nou."); }
  let data;
  try { data = await res.json(); } catch (e) { throw new Error("Răspuns invalid de la server."); }
  if (!res.ok) throw new Error((data && data.error && data.error.message) ? data.error.message : "Eroare " + res.status);
  const block = data.content && data.content.find(b => b.type === "text");
  if (!block || !block.text) throw new Error("Agentul nu a returnat text. Încearcă din nou.");
  return block.text;
}

function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {[1,2,3,4,5].map(star => (
        <span key={star} onMouseEnter={() => setHover(star)} onMouseLeave={() => setHover(0)}
          onClick={() => onChange(star)}
          style={{ fontSize: 32, cursor: "pointer", color: star <= (hover || value) ? B.terracotta : B.greige, transition: "color 0.15s" }}>★</span>
      ))}
    </div>
  );
}

function Dots({ color }) {
  return (
    <span style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
      {[0,1,2].map(i => <span key={i} style={{ width: 5, height: 5, borderRadius: "50%", background: color || B.terracotta, display: "inline-block", animation: "blink 1.2s ease-in-out " + (i*0.2) + "s infinite" }} />)}
      <style>{`@keyframes blink{0%,100%{opacity:.2;transform:scale(.7)}50%{opacity:1;transform:scale(1)}}`}</style>
    </span>
  );
}

export default function BrandCardGame() {
  const [phase, setPhase] = useState("checking"); // checking|expired|register|intro|game|summary|feedback|done
  const [userData, setUserData] = useState({ name: "", email: "" });
  const [registerError, setRegisterError] = useState("");
  const [stageIdx, setStageIdx] = useState(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [answers, setAnswers] = useState({});
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [animating, setAnimating] = useState(false);
  const [agentResponse, setAgentResponse] = useState(null);
  const [agentLoading, setAgentLoading] = useState(false);
  const [agentError, setAgentError] = useState(null);
  const [rating, setRating] = useState(0);
  const [testimonial, setTestimonial] = useState("");
  const [testimonialQuestion, setTestimonialQuestion] = useState("Cu ce te-a ajutat cel mai mult acest exercițiu?");

  const stage = STAGES[stageIdx];
  const card = stage?.cards[cardIdx];
  const completedCards = Object.keys(answers).length;
  const progress = (completedCards / TOTAL_CARDS) * 100;

  // Check access expiry
  useEffect(() => {
    const stored = localStorage.getItem(ACCESS_KEY);
    if (!stored) {
      const now = Date.now();
      localStorage.setItem(ACCESS_KEY, String(now));
      setPhase("register");
    } else {
      const firstAccess = parseInt(stored, 10);
      if (Date.now() - firstAccess > THREE_DAYS_MS) {
        setPhase("expired");
      } else {
        setPhase("register");
      }
    }
  }, []);

  useEffect(() => {
    if (card) { setCurrentAnswer(answers[card.id] || ""); setAgentResponse(null); setAgentError(null); }
  }, [cardIdx, stageIdx]);

  const getPrevContext = () => {
    const ctx = {};
    STAGES.forEach(s => s.cards.forEach(c => { if (answers[c.id]) ctx[c.front] = answers[c.id]; }));
    return ctx;
  };

  const handleRegister = async () => {
    if (!userData.name.trim()) { setRegisterError("Te rugăm să introduci numele."); return; }
    if (!userData.email.trim() || !userData.email.includes("@")) { setRegisterError("Te rugăm să introduci un email valid."); return; }
    setRegisterError("");
    // Subscribe to Mailerlite in background — don't block UX
    subscribeToMailerlite(userData.name, userData.email);
    setPhase("intro");
  };

  const askAgent = async (ans) => {
    setAgentLoading(true); setAgentResponse(null); setAgentError(null);
    try { const res = await callClaude(card.front, ans, getPrevContext()); setAgentResponse(res); }
    catch (e) { setAgentError(e.message || "Eroare. Încearcă din nou."); }
    setAgentLoading(false);
  };

  const handleSave = async () => {
    if (isBlankOrDontKnow(currentAnswer)) { await askAgent(currentAnswer); return; }
    saveAndAdvance(currentAnswer);
  };

  const saveAndAdvance = (answer) => {
    if (!answer?.trim()) return;
    setAnswers(prev => ({ ...prev, [card.id]: answer.trim() }));
    goNext();
  };

  const goNext = () => {
    setAnimating(true);
    setTimeout(() => {
      setAnimating(false); setFlipped(false); setAgentResponse(null); setAgentError(null); setCurrentAnswer("");
      if (cardIdx < stage.cards.length - 1) { setCardIdx(cardIdx + 1); }
      else if (stageIdx < STAGES.length - 1) { setStageIdx(stageIdx + 1); setCardIdx(0); }
      else { setPhase("summary"); }
    }, 350);
  };

  const generateMJPrompt = () => {
    const parts = [];
    if (answers.a1) parts.push("emotional state: " + answers.a1);
    if (answers.b1) parts.push("personality: " + answers.b1);
    if (answers.b2) parts.push("keywords: " + answers.b2);
    return "Create an editorial portrait illustration of my ideal client avatar. " + parts.join(", ") + ". Style: warm, professional, magazine editorial, soft natural light, terracotta and navy tones, authentic expression --ar 3:4 --style raw";
  };

  const generateChatGPTInstructions = () => {
    const summary = [];
    STAGES.forEach(s => s.cards.forEach(c => { if (answers[c.id]) summary.push(c.front + ": " + answers[c.id]); }));
    return "Sunt " + userData.name + " și tocmai mi-am construit schița de brand. Pe baza acestor răspunsuri, creează un portret vizual ilustrat al clientei mele ideale:\n\n" + summary.join("\n") + "\n\nStilul imaginii să fie: ilustrație editorială modernă, caldă, cu tonuri de terracotta și bleumarin, femeie profesionistă autentică, fundal neutru elegant, lumină naturală moale. Format portret 3:4.";
  };

  const copyAll = () => {
    const lines = ["✦ SCHIȚA BRANDULUI MEU — " + userData.name + "\n"];
    STAGES.forEach(s => {
      lines.push("\n▸ " + s.title);
      s.cards.forEach(c => { if (answers[c.id]) lines.push("  " + c.front + "\n  → " + answers[c.id]); });
    });
    navigator.clipboard.writeText(lines.join("\n"));
  };

  // ── CHECKING ──
  if (phase === "checking") return <div style={s.root}><div style={s.centered}><Dots color={B.terracotta} /></div></div>;

  // ── EXPIRED ──
  if (phase === "expired") return (
    <div style={s.root}>
      <div style={s.centered}>
        <div style={s.expiredBox}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>⏳</div>
          <h2 style={{ color: B.navy, fontSize: 24, margin: "0 0 12px" }}>Accesul tău a expirat</h2>
          <p style={{ color: B.textLight, lineHeight: 1.6, margin: "0 0 24px" }}>Acest exercițiu a fost disponibil timp de 3 zile. Pentru a continua, înscrie-te în programul <strong>Magnet pentru Clienți</strong>.</p>
          <a href="https://adrianaradu.ro" style={{ ...s.primaryBtn, textDecoration: "none", display: "inline-block" }}>Află mai multe →</a>
        </div>
      </div>
    </div>
  );

  // ── REGISTER ──
  if (phase === "register") return (
    <div style={s.root}>
      <div style={s.registerPage}>
        {/* Header */}
        <div style={s.registerHeader}>
          <div style={s.logoArea}>
            <div style={s.logoInitials}>AR</div>
            <div>
              <div style={s.logoName}>Adriana Radu</div>
              <div style={s.logoTitle}>Business Architect for Coaches & Therapists</div>
            </div>
          </div>
        </div>

        <div style={s.registerContent}>
          <div style={s.registerLeft}>
            <div style={s.tagline}>Brandul tău în 10 minute</div>
            <h1 style={s.registerTitle}>De la „știu că sunt bun, dar nu mă găsește nimeni" la un brand clar care atrage clienții potriviți</h1>
            <p style={s.registerDesc}>Ajut coaches și terapeuți blocați în recomandări să construiască un mesaj autentic și un ecosistem de business — nu prin viralitate sau tactici de vânzare, ci prin ce știi deja.</p>
            <div style={s.benefitsList}>
              {["15 carduri ghidate de un agent AI", "Nișă, avatar, mesaj și promisiune clarificate", "Schița completă gata de folosit", "Portret vizual al clientei tale ideale"].map((b, i) => (
                <div key={i} style={s.benefit}><span style={s.benefitDot}>✦</span>{b}</div>
              ))}
            </div>
          </div>

          <div style={s.registerRight}>
            <div style={s.formCard}>
              <h2 style={s.formTitle}>Începe gratuit</h2>
              <p style={s.formSub}>Introdu datele tale pentru a accesa exercițiul</p>
              <div style={s.field}>
                <label style={s.label}>Numele tău</label>
                <input style={s.input} placeholder="ex: Maria Ionescu" value={userData.name}
                  onChange={e => setUserData(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div style={s.field}>
                <label style={s.label}>Adresa de email</label>
                <input style={s.input} type="email" placeholder="ex: maria@exemplu.ro" value={userData.email}
                  onChange={e => setUserData(p => ({ ...p, email: e.target.value }))}
                  onKeyDown={e => e.key === "Enter" && handleRegister()} />
              </div>
              {registerError && <div style={s.registerError}>{registerError}</div>}
              <button style={s.primaryBtn} onClick={handleRegister}>Vreau să îmi construiesc brandul →</button>
              <p style={s.formNote}>Datele tale sunt în siguranță. Niciun spam.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ── INTRO ──
  if (phase === "intro") return (
    <div style={s.root}>
      <div style={s.intro}>
        <div style={s.introLogo}>
          <div style={s.logoInitials}>AR</div>
          <span style={s.logoName}>Adriana Radu</span>
        </div>
        <div style={{ fontSize: 44, color: B.terracotta }}>✦</div>
        <p style={s.introLabel}>BRANDUL TĂU ÎN 10 MINUTE</p>
        <h1 style={s.introTitle}>Bine ai venit,<br />{userData.name}!</h1>
        <p style={s.introDesc}>15 carduri · 5 etape · un agent AI care te ajută la fiecare pas. Dacă nu știi ce să scrii — agentul propune. Dacă ai scris — rafinează.</p>
        <div style={s.stagesRow}>
          {STAGES.map(st => <div key={st.id} style={{ ...s.pill, background: st.color }}>{st.icon} {st.title}</div>)}
        </div>
        <button style={s.primaryBtn} onClick={() => setPhase("game")}>Începe →</button>
        <p style={s.introNote}>Nu există răspunsuri greșite. Există doar ale tale.</p>
      </div>
    </div>
  );

  // ── FEEDBACK ──
  if (phase === "feedback") return (
    <div style={s.root}>
      <div style={s.feedbackPage}>
        <div style={{ fontSize: 40, color: B.terracotta, textAlign: "center" }}>✦</div>
        <h2 style={s.feedbackTitle}>Înainte să pleci...</h2>
        <p style={s.feedbackSub}>Feedback-ul tău mă ajută să îmbunătățesc acest exercițiu pentru alți coaches și terapeuți.</p>

        <div style={s.feedbackCard}>
          <div style={s.feedbackQ}>Cum evaluezi această experiență?</div>
          <StarRating value={rating} onChange={setRating} />
          {rating > 0 && <div style={{ fontSize: 13, color: B.textLight, marginTop: 8 }}>
            {["", "Mulțumesc pentru onestitate.", "Apreciez feedback-ul.", "Mă bucur că a fost util!", "Minunat! Mă bucur mult.", "Extraordinar! Îți mulțumesc!"][rating]}
          </div>}
        </div>

        <div style={s.feedbackCard}>
          <div style={s.feedbackQ}>{testimonialQuestion}</div>
          <div style={s.testimonialOptions}>
            {["Cu ce te-a ajutat cel mai mult?", "Ce ai clarificat despre brandul tău?", "Ce ai înțeles nou despre avatarul tău?"].map(q => (
              <button key={q} style={{ ...s.qOption, borderColor: testimonialQuestion === q ? B.terracotta : B.greige, color: testimonialQuestion === q ? B.terracotta : B.textLight }}
                onClick={() => setTestimonialQuestion(q)}>{q}</button>
            ))}
          </div>
          <textarea style={s.testimonialArea} rows={4} placeholder="Scrie câteva rânduri sincere..." value={testimonial} onChange={e => setTestimonial(e.target.value)} />
        </div>

        <button style={s.primaryBtn} onClick={() => setPhase("done")}>Trimite și finalizează →</button>
        <button style={s.skipBtn} onClick={() => setPhase("done")}>Sari peste</button>
      </div>
    </div>
  );

  // ── DONE ──
  const waMessage = encodeURIComponent("Bună, Adriana! Tocmai am parcurs exercițiul de brand și am clarificat nișa, avatarul și mesajul meu. Aș vrea să discutăm cum le pun cap la cap într-un ecosistem de business. Numele meu este " + userData.name + ".");

  if (phase === "done") return (
    <div style={s.root}>
      <div style={s.donePage}>
        <div style={{ fontSize: 48, textAlign: "center" }}>✦</div>
        <h2 style={s.doneTitle}>Felicitări, {userData.name}!</h2>
        <p style={s.doneSub}>Ai nișa. Ai avatarul. Ai mesajul. Acestea sunt piesele esențiale ale brandului tău.</p>

        {/* CTA principal */}
        <div style={s.ctaBox}>
          <div style={s.ctaEyebrow}>PASUL URMĂTOR</div>
          <h3 style={s.ctaTitle}>Vrei să le pui cap la cap într-un ecosistem care aduce clienți?</h3>
          <p style={s.ctaDesc}>Claritatea e primul pas. Sistemul e cel care transformă claritatea în clienți reali — fără viralitate, fără tactici de vânzare, ci prin ce știi deja.</p>
          <a href={WHATSAPP_URL + "?text=" + waMessage}
            target="_blank" rel="noopener noreferrer" style={s.ctaBtn}>
            <span style={{ fontSize: 20 }}>💬</span>
            Scrie-mi pe WhatsApp
          </a>
          <p style={s.ctaNote}>Răspund personal în 24h</p>
        </div>

        <div style={s.doneCard}>
          <div style={{ color: B.terracotta, fontWeight: 700, marginBottom: 8, fontSize: 11, letterSpacing: "0.1em", fontFamily: "sans-serif" }}>ÎNTRE TIMP</div>
          <p style={{ color: B.text, lineHeight: 1.7, margin: 0, fontSize: 14 }}>Urmărește-mă pe <strong>Facebook și Instagram</strong> pentru conținut practic despre brand, comunitate și atragerea clienților potriviți — fără tactici de vânzare agresive.</p>
        </div>
      </div>
    </div>
  );

  // ── SUMMARY ──
  if (phase === "summary") return (
    <div style={s.root}>
      <div style={s.summary}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <span style={{ fontSize: 40, color: B.terracotta, display: "block", marginBottom: 12 }}>✦</span>
          <h2 style={s.sumTitle}>Brandul tău, {userData.name}</h2>
          <p style={s.sumSub}>{completedCards} răspunsuri · schița ta completă de brand</p>
        </div>

        {STAGES.map(st => {
          const filled = st.cards.filter(c => answers[c.id]);
          if (!filled.length) return null;
          return (
            <div key={st.id} style={{ ...s.sumSection, borderColor: st.color }}>
              <div style={{ ...s.sumSectionTitle, color: st.color }}>{st.icon} {st.title}</div>
              {filled.map(c => (
                <div key={c.id} style={s.sumItem}>
                  <div style={s.sumQ}>{c.front}</div>
                  <div style={s.sumA}>{answers[c.id]}</div>
                </div>
              ))}
            </div>
          );
        })}

        {/* ChatGPT instructions for avatar image */}
        <div style={{ ...s.instructionBox, borderColor: B.terracotta }}>
          <div style={{ color: B.terracotta, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", marginBottom: 12 }}>✦ CREEAZĂ POZA AVATARULUI TĂU ÎN CHATGPT</div>
          <div style={s.steps}>
            <div style={s.step}><span style={{ ...s.stepNum, background: B.terracotta }}>1</span><span>Deschide <strong>ChatGPT</strong> (chat.openai.com) și asigură-te că ești pe GPT-4o</span></div>
            <div style={s.step}><span style={{ ...s.stepNum, background: B.terracotta }}>2</span><span>Copiază promptul de mai jos și lipește-l în ChatGPT</span></div>
            <div style={s.step}><span style={{ ...s.stepNum, background: B.terracotta }}>3</span><span>ChatGPT va genera imaginea — descarcă-o și folosește-o în materialele tale</span></div>
          </div>
          <div style={s.promptBox}>
            <div style={s.promptText}>{generateChatGPTInstructions()}</div>
          </div>
          <button style={{ ...s.copyBtn, background: B.terracotta }} onClick={() => navigator.clipboard.writeText(generateChatGPTInstructions())}>
            Copiază promptul pentru ChatGPT ✦
          </button>
          <div style={{ marginTop: 10, fontSize: 12, color: B.textLight }}>
            <strong>Alternativ în Midjourney:</strong> adaugă la prompt <code style={{ background: "#eee", padding: "2px 6px", borderRadius: 4 }}>--ar 3:4 --style raw</code>
          </div>
        </div>

        <div style={s.sumActions}>
          <button style={{ ...s.copyBtn, background: B.navy }} onClick={copyAll}>Copiază schița completă ✦</button>
          <button style={{ ...s.primaryBtn, background: B.terracotta }} onClick={() => setPhase("feedback")}>Finalizează →</button>
        </div>
      </div>
    </div>
  );

  // ── GAME ──
  return (
    <div style={s.root}>
      <div style={{ width: "100%", height: 3, background: B.greige, position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ height: "100%", background: stage.color, width: progress + "%", transition: "width 0.5s ease" }} />
      </div>

      {/* Top bar */}
      <div style={s.gameTopBar}>
        <div style={s.logoInitialsSmall}>AR</div>
        <div style={s.stageDots}>
          {STAGES.map((st, i) => <div key={st.id} style={{ width: 8, height: 8, borderRadius: "50%", background: i <= stageIdx ? st.color : B.greige, transform: i === stageIdx ? "scale(1.5)" : "scale(1)", transition: "all 0.4s" }} />)}
        </div>
        <div style={{ fontSize: 12, color: B.textLight, fontFamily: "sans-serif" }}>{completedCards}/{TOTAL_CARDS}</div>
      </div>

      <div style={s.gameArea}>
        <div style={s.stageInfo}>
          <span style={{ fontSize: 24, color: stage.color }}>{stage.icon}</span>
          <div>
            <div style={{ fontSize: 10, fontFamily: "sans-serif", fontWeight: 700, letterSpacing: "0.22em", color: stage.color }}>{stage.title}</div>
            <div style={{ fontSize: 12, color: B.textLight, fontStyle: "italic" }}>{stage.subtitle}</div>
          </div>
          <div style={{ marginLeft: "auto", fontSize: 12, color: B.greige, fontFamily: "sans-serif" }}>{cardIdx + 1}/{stage.cards.length}</div>
        </div>

        <div style={{ opacity: animating ? 0 : 1, transform: animating ? "translateY(16px)" : "translateY(0)", transition: "all 0.3s ease" }}>
          {!flipped ? (
            <div style={{ ...s.cardFront, borderColor: stage.color + "50" }} onClick={() => setFlipped(true)}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: stage.color, borderRadius: "12px 12px 0 0" }} />
              <div style={{ position: "absolute", right: 22, top: 20, fontSize: 44, color: B.greige, fontWeight: 400 }}>{String(stageIdx * 3 + cardIdx + 1).padStart(2, "0")}</div>
              <div style={s.question}>{card.front}</div>
              <div style={s.hint}>{card.hint}</div>
              <div style={{ fontSize: 11, fontFamily: "sans-serif", letterSpacing: "0.05em", color: stage.color }}>Atinge pentru a răspunde →</div>
            </div>
          ) : (
            <div style={{ ...s.cardBack, borderColor: stage.color + "50" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: stage.color, borderRadius: "12px 12px 0 0" }} />
              <div style={s.question}>{card.front}</div>
              <textarea style={{ ...s.textarea, borderColor: stage.color + "60", outlineColor: stage.color }}
                value={currentAnswer} onChange={e => setCurrentAnswer(e.target.value)}
                placeholder={card.placeholder} rows={3} autoFocus />
              <button style={{ ...s.agentBtn, borderColor: stage.color + "80", color: stage.color }}
                onClick={() => askAgent(currentAnswer)} disabled={agentLoading}>
                {agentLoading ? <><Dots color={stage.color} /><span style={{ marginLeft: 8 }}>Agentul analizează...</span></> : "✦ Cere ajutorul agentului"}
              </button>
              {agentError && (
                <div style={s.errorBox}>
                  ⚠ {agentError}
                  <button style={s.retryBtn} onClick={() => askAgent(currentAnswer)}>Încearcă din nou</button>
                </div>
              )}
              {agentResponse && (
                <div style={{ ...s.agentBox, borderColor: stage.color + "50" }}>
                  <div style={{ fontSize: 10, fontFamily: "sans-serif", fontWeight: 700, letterSpacing: "0.2em", color: stage.color, marginBottom: 8 }}>✦ AGENTUL SUGEREAZĂ</div>
                  <p style={{ fontSize: 14, lineHeight: 1.72, color: B.text, margin: 0 }}>{agentResponse}</p>
                  <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                    <button style={{ ...s.acceptBtn, background: stage.color }} onClick={() => { setCurrentAnswer(agentResponse); setAgentResponse(null); }}>Preia sugestia</button>
                    <button style={s.ignoreBtn} onClick={() => setAgentResponse(null)}>Păstrez ce am scris</button>
                  </div>
                </div>
              )}
              <div style={{ display: "flex", gap: 10 }}>
                <button style={{ ...s.primaryBtn, opacity: agentLoading ? 0.5 : 1, flex: 1, padding: "12px 16px" }}
                  onClick={handleSave} disabled={agentLoading}>
                  {!currentAnswer.trim() ? "Cere sugestie →" : "Salvează →"}
                </button>
                <button style={s.skipBtn} onClick={goNext}>Sari</button>
              </div>
            </div>
          )}
        </div>

        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: 11, color: B.greige, fontFamily: "sans-serif" }}>{completedCards} salvate · {TOTAL_CARDS - completedCards} rămase</span>
        </div>
      </div>
    </div>
  );
}

const s = {
  root: { minHeight: "100vh", background: B.cream, fontFamily: "'Georgia','Times New Roman',serif", color: B.text, display: "flex", flexDirection: "column", alignItems: "center" },
  centered: { display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" },

  // Register
  registerPage: { width: "100%", maxWidth: 960, padding: "0 24px 60px" },
  registerHeader: { padding: "24px 0", borderBottom: "1px solid " + B.greige, marginBottom: 48 },
  logoArea: { display: "flex", alignItems: "center", gap: 14 },
  logoInitials: { width: 44, height: 44, borderRadius: "50%", background: B.navy, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, fontFamily: "sans-serif", flexShrink: 0 },
  logoName: { fontSize: 16, fontWeight: 700, color: B.navy, fontFamily: "sans-serif" },
  logoTitle: { fontSize: 12, color: B.textLight, fontFamily: "sans-serif" },
  registerContent: { display: "flex", gap: 60, alignItems: "flex-start", flexWrap: "wrap" },
  registerLeft: { flex: "1 1 320px" },
  tagline: { fontSize: 11, letterSpacing: "0.25em", color: B.terracotta, fontFamily: "sans-serif", fontWeight: 700, marginBottom: 16 },
  registerTitle: { fontSize: "clamp(28px,4vw,42px)", fontWeight: 400, lineHeight: 1.2, margin: "0 0 20px", color: B.navy },
  registerDesc: { fontSize: 16, lineHeight: 1.75, color: B.textLight, margin: "0 0 28px" },
  benefitsList: { display: "flex", flexDirection: "column", gap: 10 },
  benefit: { display: "flex", alignItems: "flex-start", gap: 10, fontSize: 15, color: B.text, lineHeight: 1.5 },
  benefitDot: { color: B.terracotta, flexShrink: 0, marginTop: 2 },
  registerRight: { flex: "1 1 280px" },
  formCard: { background: "#fff", border: "1px solid " + B.greige, borderRadius: 16, padding: 32, boxShadow: "0 4px 24px rgba(46,65,126,0.08)" },
  formTitle: { fontSize: 22, fontWeight: 400, color: B.navy, margin: "0 0 8px" },
  formSub: { fontSize: 14, color: B.textLight, margin: "0 0 24px", lineHeight: 1.5 },
  field: { display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 },
  label: { fontSize: 12, fontFamily: "sans-serif", fontWeight: 600, color: B.navy, letterSpacing: "0.05em" },
  input: { background: B.cream, border: "1px solid " + B.greige, borderRadius: 8, padding: "12px 14px", fontSize: 15, color: B.text, fontFamily: "'Georgia',serif", outline: "none", width: "100%", boxSizing: "border-box" },
  registerError: { background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: 6, padding: "10px 14px", fontSize: 13, color: "#dc2626", marginBottom: 12 },
  primaryBtn: { background: B.navy, color: "#fff", border: "none", padding: "14px 24px", fontSize: 15, borderRadius: 8, cursor: "pointer", fontFamily: "'Georgia',serif", width: "100%", transition: "opacity 0.2s" },
  formNote: { fontSize: 11, color: B.textLight, textAlign: "center", margin: "12px 0 0", fontStyle: "italic" },

  // Expired
  expiredBox: { background: "#fff", border: "1px solid " + B.greige, borderRadius: 16, padding: 40, maxWidth: 400, textAlign: "center" },

  // Intro
  intro: { maxWidth: 500, margin: "0 auto", padding: "60px 28px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 },
  introLogo: { display: "flex", alignItems: "center", gap: 10, marginBottom: 8 },
  introLabel: { fontSize: 10, letterSpacing: "0.35em", color: B.terracotta, margin: 0, fontFamily: "sans-serif", fontWeight: 700 },
  introTitle: { fontSize: "clamp(36px,7vw,58px)", fontWeight: 400, lineHeight: 1.1, margin: 0, color: B.navy },
  introDesc: { fontSize: 15, lineHeight: 1.75, color: B.textLight, maxWidth: 380, margin: 0 },
  stagesRow: { display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" },
  pill: { display: "flex", alignItems: "center", gap: 5, padding: "5px 12px", borderRadius: 20, fontSize: 10, fontFamily: "sans-serif", fontWeight: 700, letterSpacing: "0.08em", color: "#fff" },
  introNote: { fontSize: 12, color: B.textLight, fontStyle: "italic", margin: 0 },

  // Game
  gameTopBar: { width: "100%", maxWidth: 520, display: "flex", alignItems: "center", gap: 16, padding: "14px 20px 0" },
  logoInitialsSmall: { width: 32, height: 32, borderRadius: "50%", background: B.navy, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, fontFamily: "sans-serif", flexShrink: 0 },
  stageDots: { display: "flex", gap: 8, flex: 1, justifyContent: "center" },
  gameArea: { width: "100%", maxWidth: 520, padding: "14px 20px 48px", display: "flex", flexDirection: "column", gap: 14 },
  stageInfo: { display: "flex", alignItems: "center", gap: 12 },
  cardFront: { background: "#fff", border: "1px solid", borderRadius: 12, padding: "36px 28px 28px", cursor: "pointer", position: "relative", overflow: "hidden", minHeight: 230, display: "flex", flexDirection: "column", gap: 14, boxShadow: "0 2px 16px rgba(46,65,126,0.06)" },
  cardBack: { background: "#fff", border: "1px solid", borderRadius: 12, padding: "28px", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column", gap: 13, boxShadow: "0 2px 16px rgba(46,65,126,0.06)" },
  question: { fontSize: "clamp(16px,3vw,20px)", lineHeight: 1.45, color: B.navy, paddingRight: 50 },
  hint: { fontSize: 12, color: B.textLight, fontStyle: "italic", lineHeight: 1.5, marginTop: "auto" },
  textarea: { background: B.cream, border: "1px solid", borderRadius: 8, padding: "12px 14px", color: B.text, fontSize: 14, lineHeight: 1.65, resize: "vertical", fontFamily: "'Georgia',serif", width: "100%", boxSizing: "border-box" },
  agentBtn: { background: "transparent", border: "1px solid", borderRadius: 6, padding: "10px 16px", fontSize: 13, cursor: "pointer", fontFamily: "'Georgia',serif", display: "flex", alignItems: "center", gap: 6 },
  errorBox: { background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: 8, padding: "12px 16px", fontSize: 13, color: "#dc2626", lineHeight: 1.5, display: "flex", flexDirection: "column", gap: 8 },
  retryBtn: { background: "transparent", border: "1px solid #fca5a5", color: "#dc2626", padding: "6px 14px", fontSize: 12, borderRadius: 5, cursor: "pointer", fontFamily: "'Georgia',serif", alignSelf: "flex-start" },
  agentBox: { background: B.cream, border: "1px solid", borderRadius: 10, padding: "16px 18px" },
  acceptBtn: { color: "#fff", border: "none", padding: "9px 16px", fontSize: 13, borderRadius: 5, cursor: "pointer", fontFamily: "'Georgia',serif", flex: 1 },
  ignoreBtn: { background: "transparent", border: "1px solid " + B.greige, color: B.textLight, padding: "9px 12px", fontSize: 12, borderRadius: 5, cursor: "pointer", fontFamily: "'Georgia',serif" },
  skipBtn: { background: "transparent", border: "1px solid " + B.greige, color: B.textLight, padding: "12px 14px", fontSize: 12, borderRadius: 6, cursor: "pointer", fontFamily: "'Georgia',serif" },

  // Summary
  summary: { maxWidth: 580, margin: "0 auto", padding: "48px 22px 60px", display: "flex", flexDirection: "column", gap: 22 },
  sumTitle: { fontSize: "clamp(26px,5vw,38px)", fontWeight: 400, margin: "10px 0 8px", color: B.navy },
  sumSub: { fontSize: 14, color: B.textLight, fontStyle: "italic", margin: 0 },
  sumSection: { borderLeft: "3px solid", paddingLeft: 18, display: "flex", flexDirection: "column", gap: 14 },
  sumSectionTitle: { fontSize: 10, fontFamily: "sans-serif", fontWeight: 700, letterSpacing: "0.2em", marginBottom: 2 },
  sumItem: { display: "flex", flexDirection: "column", gap: 5 },
  sumQ: { fontSize: 12, color: B.textLight, fontStyle: "italic", lineHeight: 1.4 },
  sumA: { fontSize: 15, color: B.text, lineHeight: 1.65 },
  instructionBox: { background: "#fff", border: "2px solid", borderRadius: 12, padding: "24px", display: "flex", flexDirection: "column", gap: 14 },
  steps: { display: "flex", flexDirection: "column", gap: 10 },
  step: { display: "flex", alignItems: "flex-start", gap: 12, fontSize: 14, color: B.text, lineHeight: 1.5 },
  stepNum: { width: 24, height: 24, borderRadius: "50%", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontFamily: "sans-serif", fontWeight: 700, flexShrink: 0 },
  promptBox: { background: B.cream, borderRadius: 8, padding: "14px 16px", border: "1px dashed " + B.greige },
  promptText: { fontSize: 13, color: B.text, lineHeight: 1.6, whiteSpace: "pre-wrap" },
  copyBtn: { color: "#fff", border: "none", padding: "12px 20px", fontSize: 13, borderRadius: 6, cursor: "pointer", fontFamily: "'Georgia',serif" },
  sumActions: { display: "flex", gap: 10, flexWrap: "wrap" },

  // Feedback
  feedbackPage: { maxWidth: 500, margin: "0 auto", padding: "48px 24px 60px", display: "flex", flexDirection: "column", gap: 20 },
  feedbackTitle: { fontSize: "clamp(28px,5vw,40px)", fontWeight: 400, color: B.navy, textAlign: "center", margin: "8px 0 0" },
  feedbackSub: { fontSize: 15, color: B.textLight, textAlign: "center", lineHeight: 1.65, margin: 0 },
  feedbackCard: { background: "#fff", border: "1px solid " + B.greige, borderRadius: 12, padding: "24px", display: "flex", flexDirection: "column", gap: 14 },
  feedbackQ: { fontSize: 17, color: B.navy, lineHeight: 1.4 },
  testimonialOptions: { display: "flex", flexDirection: "column", gap: 8 },
  qOption: { background: "transparent", border: "1px solid", borderRadius: 6, padding: "8px 14px", fontSize: 13, cursor: "pointer", fontFamily: "'Georgia',serif", textAlign: "left", transition: "all 0.2s" },
  testimonialArea: { background: B.cream, border: "1px solid " + B.greige, borderRadius: 8, padding: "12px 14px", color: B.text, fontSize: 14, lineHeight: 1.65, resize: "vertical", fontFamily: "'Georgia',serif", width: "100%", boxSizing: "border-box" },

  // Done
  donePage: { maxWidth: 520, margin: "0 auto", padding: "60px 24px", display: "flex", flexDirection: "column", gap: 20, alignItems: "center", textAlign: "center" },
  doneTitle: { fontSize: "clamp(28px,5vw,40px)", fontWeight: 400, color: B.navy, margin: "8px 0 0" },
  doneSub: { fontSize: 16, color: B.textLight, lineHeight: 1.7, margin: 0 },
  doneCard: { background: "#fff", border: "1px solid " + B.greige, borderRadius: 12, padding: "20px 24px", width: "100%" },
  ctaBox: { background: B.navy, borderRadius: 16, padding: "32px 28px", width: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 },
  ctaEyebrow: { fontSize: 10, letterSpacing: "0.3em", color: B.dustyBlue, fontFamily: "sans-serif", fontWeight: 700 },
  ctaTitle: { fontSize: "clamp(20px,4vw,28px)", color: "#fff", fontWeight: 400, lineHeight: 1.3, margin: 0 },
  ctaDesc: { fontSize: 15, color: B.dustyBlue, lineHeight: 1.65, margin: 0 },
  ctaBtn: { background: B.terracotta, color: "#fff", border: "none", padding: "16px 28px", fontSize: 16, borderRadius: 8, cursor: "pointer", fontFamily: "'Georgia',serif", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 400 },
  ctaNote: { fontSize: 12, color: B.dustyBlue, opacity: 0.7, fontStyle: "italic" },
};
