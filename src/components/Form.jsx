import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ═══════════════════════════════════════════════════════════
// QUESTIONS  — add  knownHint / knownQuip  to any question
// to show the playful "I already know…" teaser badge.
// ═══════════════════════════════════════════════════════════
const SECTIONS = [
  {
    title: "🍓 Food & Taste",
    gradient: ["#f43f5e", "#ec4899"],
    questions: [
      {
        key: "favoriteFruit",
        icon: "🍓",
        label: "What is your favorite fruit?",
        ph: "Strawberries? Mangoes? tell meeee 🥺",
      },
      {
        key: "favoriteFastFood",
        icon: "🍟",
        label: "Your favorite fast food?",
        ph: "Pizza, burgers, fries? 😋",
      },
      {
        key: "favoriteIceCream",
        icon: "🍦",
        label: "Favorite ice cream flavor?",
        ph: "Vanilla? Butterscotch? 🍨",
      },
      {
        key: "favoriteDessert",
        icon: "🍰",
        label: "Favorite dessert?",
        ph: "Cake, cookies, gulab jamun? 🍪",
      },
      {
        key: "favoriteDrink",
        icon: "🧋",
        label: "Favorite drink?",
        ph: "Bubble tea? Cold coffee? 🥤",
      },
    ],
  },
  {
    title: "🎶 Music & Movies",
    gradient: ["#a855f7", "#ec4899"],
    questions: [
      {
        key: "favoriteSong",
        icon: "🎶",
        label: "Your favorite song right now?",
        ph: "Tell me the name, I'll listen too 🎵",
      },
      {
        key: "songRemindsOfMe",
        icon: "💕",
        label: "A song that reminds you of me?",
        ph: "Aww I bet it's beautiful 🥺",
      },
      {
        key: "favoriteArtist",
        icon: "🎤",
        label: "Favorite singer or artist?",
        ph: "Who lives in your playlist? 🎧",
      },
      {
        key: "comfortMovie",
        icon: "🎬",
        label: "Your comfort movie?",
        ph: "The one you rewatch when sad? 📽️",
      },
      {
        key: "favoriteWebSeries",
        icon: "🍿",
        label: "Favorite web series?",
        ph: "Netflix, Prime, Hotstar? 📺",
      },
    ],
  },
  {
    title: "💖 Personal & Cute",
    gradient: ["#ec4899", "#f43f5e"],
    questions: [
      {
        key: "favoriteColor",
        icon: "🎨",
        label: "Your favorite color?",
        ph: "Pink? Blue? Lavender? 🌈",
      },
      {
        key: "comfortPlace",
        icon: "🏡",
        label: "Your comfort place?",
        ph: "Home, bed, a café? 🛋️",
      },
      {
        key: "makesHappiest",
        icon: "😊",
        label: "What makes you happiest?",
        ph: "Tell meeee 🥺",
      },
      {
        key: "makesFeelLoved",
        icon: "💞",
        label: "What makes you feel loved?",
        ph: "Hugs? Words? Small gestures? 🤗",
      },
      {
        key: "biggestDream",
        icon: "🌈",
        label: "Your biggest dream?",
        ph: "I want to know your deepest wish ✨",
      },
    ],
  },
  {
    title: "🥺 About Us",
    gradient: ["#ec4899", "#a855f7"],
    questions: [
      {
        key: "favoriteMemory",
        icon: "💭",
        label: "Your favorite memory with me?",
        ph: "That time we… 🥺",
      },
      {
        key: "firstImpression",
        icon: "😳",
        label: "First impression of me?",
        ph: "What did you think? 😊",
      },
      {
        key: "loveAboutMe",
        icon: "💖",
        label: "One thing you love about me?",
        ph: "Just one? 🥰 Tell me!",
      },
      {
        key: "makesSmile",
        icon: "😄",
        label: "One thing I do that makes you smile?",
        ph: "I love knowing this 😊",
      },
      {
        key: "wantToDoTogether",
        icon: "🌍",
        label: "One thing you want to do together?",
        ph: "Travel, explore, adventure? ✈️",
        knownHint: "a lot of things! 😄",
        knownQuip: "but any one, the best one! 🌅",
      },
      {
        key: "dreamDate",
        icon: "🌹",
        label: "Your dream date would be like?",
        ph: "Romantic dinner? Stargazing? 🕯️",
      },
      {
        key: "cuteNickname",
        icon: "🥺",
        label: "A nickname for me?",
        ph: "What would you call me? 💕",
      },
    ],
  },
  {
    title: "🌸 Fun & Random",
    gradient: ["#f43f5e", "#a855f7"],
    questions: [
      {
        key: "comfortActivity",
        icon: "🎧",
        label: "Your go-to comfort activity?",
        ph: "Music, reading, walks? 📖",
      },
      {
        key: "lateNightSnack",
        icon: "🌙",
        label: "Late night snack you love?",
        ph: "Chips, chocolate, Maggi? 🍫",
      },
      {
        key: "beachOrMountains",
        icon: "🏖️",
        label: "Beach or mountains?",
        ph: "Waves or peaks? ☀️❄️",
      },
      {
        key: "sunriseOrSunset",
        icon: "🌅",
        label: "Sunrise or sunset?",
        ph: "But tell me~ 🥺",
        knownHint: "sunset 🌅",
        knownQuip: "am I right? 🥺",
      },
      {
        key: "coffeeOrTea",
        icon: "☕",
        label: "Coffee or tea?",
        ph: "But tell me anyway 🥺",
        knownHint: "tea 🍵",
        knownQuip: "but I still want to hear you say it~",
      },
    ],
  },
  {
    title: "💌 Finally…",
    gradient: ["#ec4899", "#f43f5e"],
    questions: [
      {
        key: "cuteMessage",
        icon: "💌",
        label: "Write me a cute little message",
        ph: "Anything you want to say… I will cherish it forever 🥺💖",
        type: "textarea",
      },
      {
        key: "photo",
        icon: "📸",
        label: "Add a cute photo (optional)",
        ph: "",
        type: "file",
        optional: true,
      },
    ],
  },
];

// Flatten with section context
const ALL_Q = SECTIONS.flatMap((s) =>
  s.questions.map((q) => ({ ...q, sTitle: s.title, sGrad: s.gradient })),
);
const TOTAL = ALL_Q.length;

// Slide variants — direction-aware
const variants = {
  enter: (d) => ({ x: d > 0 ? "55%" : "-55%", opacity: 0 }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: (d) => ({
    x: d > 0 ? "-55%" : "55%",
    opacity: 0,
    transition: { duration: 0.18, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

// ── Google Form submission ───────────────────────────────────
// STEP 1: Replace with your Google Form action URL
//   Get it: Form → ⋮ → Get pre-filled link → "Get link" →
//   copy URL → replace "/viewform" with "/formResponse"
// const FORM_URL = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse";
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSc4DPM_ksUP57DhKb4cLi4cGFjJuL3ZTEopZPy3fMxLXp6LEw/formResponse";

// STEP 2: Replace each entry.XXXXXXX with real IDs from your form
//   Get them: Inspect form → find name="entry.XXXXXXXXX" per field
const FIELD_MAP = {
  favoriteFruit: "entry.419524806",
  favoriteFastFood: "entry.526830463",
  favoriteIceCream: "entry.830436140",
  favoriteDessert: "entry.926566802",
  favoriteDrink: "entry.587336741",
  favoriteSong: "entry.477037314",
  songRemindsOfMe: "entry.184735924",
  favoriteArtist: "entry.315198770",
  comfortMovie: "entry.960803458",
  favoriteWebSeries: "entry.829364644",
  favoriteColor: "entry.244681125",
  comfortPlace: "entry.1573687091",
  makesHappiest: "entry.467594146",
  makesFeelLoved: "entry.999953179",
  biggestDream: "entry.1557311007",
  favoriteMemory: "entry.620642649",
  firstImpression: "entry.1383836181",
  loveAboutMe: "entry.1349701086",
  makesSmile: "entry.452147816",
  wantToDoTogether: "entry.562655356",
  dreamDate: "entry.1208956628",
  cuteNickname: "entry.1546699625",
  comfortActivity: "entry.913814517",
  lateNightSnack: "entry.407650915",
  beachOrMountains: "entry.678091749",
  sunriseOrSunset: "entry.1102637685",
  coffeeOrTea: "entry.861947668",
  cuteMessage: "entry.503676509",
};

// ── Reusable style tokens ────────────────────────────────────
const nunito = "'Nunito', sans-serif";
const dancing = "'Dancing Script', cursive";

const Form = ({ name, onSubmit, isSpecial }) => {
  const [data, setData] = useState({
    favoriteFruit: "",
    favoriteFastFood: "",
    favoriteIceCream: "",
    favoriteDessert: "",
    favoriteDrink: "",
    favoriteSong: "",
    songRemindsOfMe: "",
    favoriteArtist: "",
    comfortMovie: "",
    favoriteWebSeries: "",
    favoriteColor: "",
    comfortPlace: "",
    makesHappiest: "",
    makesFeelLoved: "",
    biggestDream: "",
    favoriteMemory: "",
    firstImpression: "",
    loveAboutMe: "",
    makesSmile: "",
    wantToDoTogether: "",
    dreamDate: "",
    cuteNickname: "",
    comfortActivity: "",
    lateNightSnack: "",
    beachOrMountains: "",
    sunriseOrSunset: "",
    coffeeOrTea: "",
    cuteMessage: "",
    photo: null,
  });
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [busy, setBusy] = useState(false);
  const [focused, setFocused] = useState(false);

  // Reset focus indicator whenever the card changes
  useEffect(() => {
    setFocused(false);
  }, [step]);

  const q = ALL_Q[step];
  const isLast = step === TOTAL - 1;
  const pct = ((step + 1) / TOTAL) * 100;

  const next = () => {
    if (isLast) {
      submit();
      return;
    }
    setDir(1);
    setStep((s) => s + 1);
  };
  const prev = () => {
    if (!step) return;
    setDir(-1);
    setStep((s) => s - 1);
  };
  const upd = (k, v) => setData((p) => ({ ...p, [k]: v }));
  const onKey = (e) => {
    if (e.key === "Enter" && q.type !== "textarea") {
      e.preventDefault();
      next();
    }
  };

  const submit = async () => {
    setBusy(true);
    const fd = new FormData();
    Object.keys(data).forEach((k) => {
      if (FIELD_MAP[k] && data[k]) fd.append(FIELD_MAP[k], data[k]);
    });
    try {
      await fetch(FORM_URL, { method: "POST", body: fd, mode: "no-cors" });
    } catch {}
    setBusy(false);
    onSubmit();
  };

  // Dynamic input wrapper style based on focus state
  const wrapStyle = {
    background: focused ? "#fff" : "#fff8fc",
    border: `1.5px solid ${focused ? "rgba(244,114,182,0.6)" : "rgba(244,114,182,0.15)"}`,
    borderRadius: 14,
    overflow: "hidden",
    transition: "all 0.22s ease",
    boxShadow: focused
      ? "0 0 0 4px rgba(244,114,182,0.12), 0 4px 18px rgba(244,114,182,0.1)"
      : "0 1px 4px rgba(244,114,182,0.06)",
  };

  // Shared input element style — 16px font is CRITICAL to prevent iOS Safari zoom
  const inputEl = {
    width: "100%",
    display: "block",
    background: "transparent",
    border: "none",
    outline: "none",
    fontSize: 16,
    fontWeight: 600,
    color: "#9d174d",
    fontFamily: nunito,
    padding: "14px 16px",
    lineHeight: 1.5,
  };

  // Section pill gradient as CSS string
  const pillGrad = `linear-gradient(135deg, ${q.sGrad[0]}, ${q.sGrad[1]})`;

  return (
    <div style={{ position: "relative", zIndex: 1 }}>
      {/* ── Gradient progress bar (fixed top) ─────────────────── */}
      <div
        style={{
          position: "fixed",
          inset: "0 0 auto 0",
          height: 4,
          background: "#fce7f3",
          zIndex: 50,
        }}
      >
        <motion.div
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            height: "100%",
            background: "linear-gradient(90deg,#f9a8d4,#f472b6,#ec4899)",
            borderRadius: "0 4px 4px 0",
          }}
        />
      </div>

      {/* ── Page shell — centers everything, safe from overflow ── */}
      {/*   padding-top: 64px clears the fixed progress bar        */}
      {/*   padding-x: 20px = 20px gap between card and screen     */}
      <div
        style={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "64px 20px 40px",
          gap: 20,
          boxSizing: "border-box",
        }}
      >
        {/* ── Small step label ──────────────────────────────────── */}
        <p
          style={{
            fontFamily: nunito,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "rgba(244,114,182,0.55)",
            margin: 0,
            textAlign: "center",
          }}
        >
          {name ? `${name}'s slam book` : "Slam Book"} &nbsp;·&nbsp; {step + 1}{" "}
          of {TOTAL}
        </p>

        {/* ── Card shell — overflow:hidden clips the slide anim ─── */}
        {/*   width: '100%' + maxWidth = fills parent minus 40px    */}
        {/*   The card itself NEVER has overflow:hidden so shadow    */}
        {/*   renders correctly outside border-radius.              */}
        <div style={{ width: "100%", maxWidth: 400 }}>
          <div
            style={{
              borderRadius: 28,
              overflow: "hidden" /* ← clips AnimatePresence slide */,
              background: "#fff",           /* solid white — no repaint cost */
              boxShadow: [
                "0 2px 4px rgba(244,114,182,0.05)",
                "0 8px 24px rgba(244,114,182,0.1)",
                "0 24px 56px rgba(0,0,0,0.07)",
              ].join(", "),
            }}
          >
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={step}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                style={{ padding: "24px 22px 28px", willChange: "transform, opacity" }}
              >
                {/* ── Section badge + step counter ──────────────── */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 18,
                  }}
                >
                  <span
                    style={{
                      fontFamily: nunito,
                      fontSize: 11,
                      fontWeight: 800,
                      color: "#fff",
                      background: pillGrad,
                      borderRadius: 50,
                      padding: "5px 12px",
                      boxShadow: `0 3px 10px ${q.sGrad[0]}55`,
                      letterSpacing: "0.01em",
                      lineHeight: 1,
                    }}
                  >
                    {q.sTitle}
                  </span>
                  <span
                    style={{
                      fontFamily: nunito,
                      fontSize: 11,
                      fontWeight: 700,
                      color: "rgba(244,114,182,0.4)",
                    }}
                  >
                    {step + 1} / {TOTAL}
                  </span>
                </div>

                {/* ── Big icon — pops in with the card ─────────── */}
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22, delay: 0.08 }}
                  style={{
                    textAlign: "center",
                    fontSize: 52,
                    marginBottom: 14,
                    filter: "drop-shadow(0 3px 10px rgba(244,114,182,0.28))",
                    lineHeight: 1,
                  }}
                >
                  {q.icon}
                </motion.div>

                {/* ── Question — Dancing Script for cute handwritten feel ── */}
                <h2
                  style={{
                    fontFamily: dancing,
                    fontSize: "clamp(1.45rem, 5.8vw, 1.85rem)",
                    fontWeight: 700,
                    textAlign: "center",
                    lineHeight: 1.25,
                    marginBottom: 4,
                    background:
                      "linear-gradient(135deg, #e879a0, #f472b6, #fb7185)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {q.label}
                </h2>

                {/* ── "I already know" teaser ───────────────────── */}
                {q.knownHint && isSpecial && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      marginTop: 10,
                      marginBottom: 2,
                    }}
                  >
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "6px 12px",
                        background: "linear-gradient(135deg,#fff0f6,#fce7f3)",
                        border: "1px solid rgba(244,114,182,0.18)",
                        borderRadius: "14px 14px 14px 4px",
                        fontFamily: nunito,
                        fontSize: 11,
                        fontWeight: 700,
                        color: "#be185d",
                      }}
                    >
                      <motion.span
                        animate={{
                          rotate: [0, 22, -22, 10, 0],
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 2,
                        }}
                        style={{ fontSize: 13 }}
                      >
                        👀
                      </motion.span>
                      <span>
                        psst… I already know it&apos;s{" "}
                        <em
                          style={{
                            color: "#ec4899",
                            fontStyle: "italic",
                            fontWeight: 800,
                          }}
                        >
                          {q.knownHint}
                        </em>
                        {q.knownQuip
                          ? ` — ${q.knownQuip}`
                          : " 🥺 but still asking~"}
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* ── Input area ────────────────────────────────── */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 }}
                  style={{ marginTop: 18 }}
                >
                  {q.type === "file" ? (
                    /* Photo upload */
                    <div
                      style={{
                        borderRadius: 14,
                        padding: "18px 16px",
                        textAlign: "center",
                        background: "#fff5f9",
                        border: "2px dashed rgba(244,114,182,0.22)",
                      }}
                    >
                      <div style={{ fontSize: 32, marginBottom: 8 }}>📸</div>
                      <p
                        style={{
                          fontFamily: nunito,
                          fontSize: 12,
                          color: "rgba(244,114,182,0.55)",
                          fontWeight: 600,
                          margin: "0 0 10px",
                        }}
                      >
                        Upload a cute photo
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => upd(q.key, e.target.files[0])}
                        style={{
                          fontFamily: nunito,
                          fontSize: 13,
                          color: "#ec4899",
                          fontWeight: 700,
                        }}
                      />
                    </div>
                  ) : q.type === "textarea" ? (
                    /* Textarea */
                    <div style={wrapStyle}>
                      <textarea
                        value={data[q.key] || ""}
                        onChange={(e) => upd(q.key, e.target.value)}
                        placeholder={q.ph}
                        rows={5}
                        autoFocus
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        style={{ ...inputEl, resize: "none" }}
                      />
                    </div>
                  ) : (
                    /* Single-line text */
                    <div style={wrapStyle}>
                      <input
                        key={`field-${step}`}
                        type="text"
                        value={data[q.key] || ""}
                        onChange={(e) => upd(q.key, e.target.value)}
                        placeholder={q.ph}
                        autoFocus
                        onKeyDown={onKey}
                        onFocus={() => setFocused(true)}
                        onBlur={() => setFocused(false)}
                        style={inputEl}
                      />
                    </div>
                  )}
                </motion.div>

                {/* Enter hint — desktop only */}
                {q.type === "text" || !q.type ? (
                  <p
                    style={{
                      fontFamily: nunito,
                      fontSize: 10,
                      fontWeight: 600,
                      color: "rgba(244,114,182,0.32)",
                      textAlign: "right",
                      margin: "6px 0 0",
                    }}
                    className="hidden sm:block"
                  >
                    press Enter ↵ to continue
                  </p>
                ) : null}

                {/* ── Navigation ────────────────────────────────── */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    marginTop: 24,
                  }}
                >
                  {/* Back */}
                  <motion.button
                    type="button"
                    onClick={prev}
                    disabled={!step}
                    whileHover={step ? { scale: 1.04 } : {}}
                    whileTap={step ? { scale: 0.94 } : {}}
                    style={{
                      fontFamily: nunito,
                      fontSize: 14,
                      fontWeight: 700,
                      color: step ? "#f472b6" : "rgba(244,114,182,0.2)",
                      background: step
                        ? "rgba(255,240,246,0.9)"
                        : "transparent",
                      border: "none",
                      borderRadius: 50,
                      padding: "12px 18px",
                      minHeight: 44,
                      cursor: step ? "pointer" : "default",
                      boxShadow: step
                        ? "0 2px 10px rgba(244,114,182,0.12)"
                        : "none",
                      transition: "all 0.2s ease",
                    }}
                  >
                    ← Back
                  </motion.button>

                  {/* Continue / Send */}
                  <button
                    type="button"
                    onClick={next}
                    disabled={busy}
                    style={{
                      fontFamily: nunito,
                      fontSize: 15,
                      fontWeight: 800,
                      color: "#fff",
                      background:
                        "linear-gradient(135deg,#f472b6 0%,#ec4899 55%,#db2777 100%)",
                      border: "none",
                      borderRadius: 50,
                      padding: "12px 26px",
                      minHeight: 44,
                      cursor: "pointer",
                      boxShadow:
                        "0 6px 22px rgba(244,114,182,0.46), 0 2px 8px rgba(244,114,182,0.22)",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      opacity: busy ? 0.7 : 1,
                      transition: "opacity 0.15s, transform 0.12s",
                    }}
                    onPointerDown={(e) => { e.currentTarget.style.transform = "scale(0.95)"; }}
                    onPointerUp={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                    onPointerLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                  >
                    {busy ? (
                      <>
                        <motion.span
                          animate={{ scale: [1, 1.4, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity }}
                        >
                          💗
                        </motion.span>
                        Sending…
                      </>
                    ) : isLast ? (
                      "Send love 💕"
                    ) : (
                      "Continue →"
                    )}
                  </button>
                </div>

                {/* Skip for optional */}
                {q.optional && (
                  <div style={{ textAlign: "center", marginTop: 14 }}>
                    <button
                      type="button"
                      onClick={next}
                      style={{
                        background: "none",
                        border: "none",
                        fontFamily: nunito,
                        fontSize: 12,
                        fontWeight: 600,
                        color: "rgba(244,114,182,0.38)",
                        cursor: "pointer",
                        padding: "6px 10px",
                      }}
                    >
                      skip this one 🌸
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          {/* /card shell */}
        </div>
        {/* /maxWidth wrapper */}

        {/* ── Dot progress ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 5,
            maxWidth: 280,
          }}
        >
          {ALL_Q.map((_, i) => (
            <motion.div
              key={i}
              animate={{
                width: i === step ? 10 : 5,
                height: i === step ? 10 : 5,
                opacity: i < step ? 1 : i === step ? 1 : 0.22,
                scale: i === step ? 1 : 1,
              }}
              transition={{ duration: 0.2 }}
              style={{
                borderRadius: "50%",
                background:
                  i <= step
                    ? "linear-gradient(135deg,#f472b6,#ec4899)"
                    : "#f9a8d4",
              }}
            />
          ))}
        </motion.div>
      </div>
      {/* /page shell */}
    </div>
  );
};

export default Form;
