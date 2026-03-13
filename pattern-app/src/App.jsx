import { useState } from "react";
import { usePatterns } from "./hooks/usePatterns";
import AddPatternModal from "./components/AddPatternModal";

const tabStyle = (active) => ({
  padding: "6px 14px",
  fontSize: "12px",
  fontWeight: active ? 700 : 500,
  color: active ? "#0a0a0a" : "#666",
  background: active ? "#fff" : "transparent",
  border: active ? "1px solid #d1d1d1" : "1px solid transparent",
  borderRadius: "6px",
  cursor: "pointer",
  transition: "all 0.15s",
  whiteSpace: "nowrap",
  letterSpacing: "0.01em",
  boxShadow: active ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
});

const freqColor = (f) => {
  if (f === "Very High") return { bg: "#fee2e2", text: "#991b1b", border: "#fca5a5" };
  if (f === "High") return { bg: "#fef3c7", text: "#92400e", border: "#fcd34d" };
  if (f === "Medium-High") return { bg: "#dbeafe", text: "#1e40af", border: "#93c5fd" };
  return { bg: "#e0e7ff", text: "#3730a3", border: "#a5b4fc" };
};

export default function App() {
  const { patterns, addPattern, deletePattern } = usePatterns();
  const [selected, setSelected] = useState(0);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [showTwists, setShowTwists] = useState(false);
  const [showProblems, setShowProblems] = useState(false);
  const [quizMode, setQuizMode] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const p = patterns[selected] || patterns[0];
  if (!p) return <div style={{ padding: 40, fontFamily: "monospace" }}>No patterns yet. Click "+ ADD CARD" to add one!</div>;
  const fc = freqColor(p.freq);

  const handleAdd = (pattern) => {
    addPattern(pattern);
    setShowAddModal(false);
    setSelected(patterns.length);
    setShowSkeleton(false);
    setShowTwists(false);
    setShowProblems(false);
  };

  const handleDelete = (id) => {
    deletePattern(id);
    setConfirmDelete(null);
    if (selected >= patterns.length - 1) {
      setSelected(Math.max(0, patterns.length - 2));
    }
  };

  return (
    <div style={{
      fontFamily: "'IBM Plex Mono', 'SF Mono', 'Fira Code', monospace",
      background: "#fafaf9",
      minHeight: "100vh",
      color: "#1a1a1a",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        pre { white-space: pre-wrap; word-break: break-word; }
        ::-webkit-scrollbar { height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #ccc; border-radius: 2px; }
      `}</style>

      {/* Header */}
      <div style={{
        borderBottom: "1px solid #e5e5e5",
        padding: "20px 24px 16px",
        background: "#fff",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
          <div>
            <div style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#999",
              marginBottom: "4px"
            }}>
              FAANG Pattern Recognition System
            </div>
            <div style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "22px",
              fontWeight: 700,
              color: "#0a0a0a",
              lineHeight: 1.2,
            }}>
              {patterns.length} Core Patterns — Drop Format
            </div>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={() => setShowAddModal(true)}
              style={{
                padding: "8px 16px",
                fontSize: "12px",
                fontWeight: 600,
                fontFamily: "'IBM Plex Mono', monospace",
                color: "#059669",
                background: "#ecfdf5",
                border: "1.5px solid #059669",
                borderRadius: "6px",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              + ADD CARD
            </button>
            <button
              onClick={() => { setQuizMode(!quizMode); setShowSkeleton(false); setShowTwists(false); setShowProblems(false); }}
              style={{
                padding: "8px 16px",
                fontSize: "12px",
                fontWeight: 600,
                fontFamily: "'IBM Plex Mono', monospace",
                color: quizMode ? "#fff" : "#0a0a0a",
                background: quizMode ? "#0a0a0a" : "#fff",
                border: "1.5px solid #0a0a0a",
                borderRadius: "6px",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              {quizMode ? "◼ EXIT QUIZ" : "▶ QUIZ MODE"}
            </button>
          </div>
        </div>

        {/* Pattern Tabs */}
        <div style={{
          display: "flex",
          gap: "4px",
          overflowX: "auto",
          paddingBottom: "4px",
        }}>
          {patterns.map((pat, i) => (
            <button
              key={pat.id}
              onClick={() => { setSelected(i); setShowSkeleton(false); setShowTwists(false); setShowProblems(false); }}
              style={tabStyle(selected === i)}
            >
              {pat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: "20px 24px", maxWidth: "900px" }}>
        {/* Pattern Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <span style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "20px",
            fontWeight: 700,
          }}>
            {p.name}
          </span>
          <span style={{
            fontSize: "11px",
            fontWeight: 600,
            padding: "3px 10px",
            borderRadius: "100px",
            background: fc.bg,
            color: fc.text,
            border: `1px solid ${fc.border}`,
          }}>
            {p.freq}
          </span>
          {p.id > 10 && (
            confirmDelete === p.id ? (
              <div style={{ display: "flex", gap: "6px", marginLeft: "auto" }}>
                <button onClick={() => handleDelete(p.id)} style={{
                  padding: "4px 12px", fontSize: "11px", fontWeight: 600,
                  fontFamily: "'IBM Plex Mono', monospace",
                  color: "#fff", background: "#dc2626", border: "1px solid #dc2626",
                  borderRadius: "4px", cursor: "pointer",
                }}>YES, DELETE</button>
                <button onClick={() => setConfirmDelete(null)} style={{
                  padding: "4px 12px", fontSize: "11px", fontWeight: 600,
                  fontFamily: "'IBM Plex Mono', monospace",
                  color: "#666", background: "#fff", border: "1px solid #d1d1d1",
                  borderRadius: "4px", cursor: "pointer",
                }}>CANCEL</button>
              </div>
            ) : (
              <button onClick={() => setConfirmDelete(p.id)} style={{
                marginLeft: "auto",
                padding: "4px 10px", fontSize: "11px", fontWeight: 500,
                fontFamily: "'IBM Plex Mono', monospace",
                color: "#a8a29e", background: "transparent", border: "1px solid #e7e5e4",
                borderRadius: "4px", cursor: "pointer",
              }}>✕ Remove</button>
            )
          )}
        </div>

        {/* SIGNAL */}
        <Section title="SIGNAL — When You See These Words, Reach For This">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {p.signals.map((s, i) => (
              <span key={i} style={{
                fontSize: "13px",
                padding: "5px 12px",
                background: "#f5f5f4",
                border: "1px solid #e7e5e4",
                borderRadius: "4px",
                fontWeight: 500,
              }}>
                {quizMode ? "▮▮▮▮▮▮" : s}
              </span>
            ))}
          </div>
          {quizMode && <QuizHint text="Can you list the trigger signals for this pattern?" />}
        </Section>

        {/* I/O SHAPE */}
        <Section title="I/O SHAPE">
          <div style={{ display: "flex", gap: "12px", alignItems: "stretch", flexWrap: "wrap" }}>
            <IOBox label="INPUT" content={quizMode ? "???" : p.io.input} color="#059669" />
            <div style={{ display: "flex", alignItems: "center", fontSize: "18px", color: "#999", fontWeight: 700 }}>→</div>
            <IOBox label="OUTPUT" content={quizMode ? "???" : p.io.output} color="#7c3aed" />
          </div>
        </Section>

        {/* CORE IDEA */}
        <Section title="CORE IDEA — One Sentence, This Is Why It Works">
          <div style={{
            fontSize: "14px",
            lineHeight: 1.7,
            fontFamily: "'IBM Plex Sans', sans-serif",
            color: "#292524",
            padding: "14px 16px",
            background: "#fffbeb",
            border: "1px solid #fde68a",
            borderRadius: "6px",
            fontWeight: 500,
          }}>
            {quizMode ? "In your own words — why does this pattern achieve better time complexity than brute force?" : p.core}
          </div>
        </Section>

        {/* SKELETON */}
        <RevealSection
          title="SKELETON — Minimal Template"
          show={showSkeleton}
          onToggle={() => setShowSkeleton(!showSkeleton)}
        >
          <pre style={{
            fontSize: "12.5px",
            lineHeight: 1.65,
            padding: "16px",
            background: "#1a1a1a",
            color: "#e5e5e5",
            borderRadius: "6px",
            overflow: "auto",
            fontFamily: "'IBM Plex Mono', monospace",
          }}>
            {p.skeleton}
          </pre>
        </RevealSection>

        {/* TWISTS */}
        {p.twists && p.twists.length > 0 && (
          <RevealSection
            title="TWISTS — One Change, Different Pattern"
            show={showTwists}
            onToggle={() => setShowTwists(!showTwists)}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {p.twists.map((t, i) => (
                <div key={i} style={{
                  padding: "12px 16px",
                  background: "#fff",
                  border: "1px solid #e7e5e4",
                  borderRadius: "6px",
                }}>
                  <div style={{ fontSize: "12px", color: "#dc2626", fontWeight: 600, marginBottom: "4px" }}>
                    IF: {t.change}
                  </div>
                  <div style={{ fontSize: "13px", fontFamily: "'IBM Plex Sans', sans-serif", color: "#44403c", fontWeight: 500 }}>
                    THEN → {t.becomes}
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>
        )}

        {/* PRACTICE PROBLEMS */}
        {p.problems && p.problems.length > 0 && (
          <RevealSection
            title="PRACTICE — Start Here"
            show={showProblems}
            onToggle={() => setShowProblems(!showProblems)}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {p.problems.map((prob, i) => (
                <div key={i} style={{
                  fontSize: "13px",
                  padding: "8px 12px",
                  background: i === 0 ? "#f0fdf4" : "#fff",
                  border: `1px solid ${i === 0 ? "#bbf7d0" : "#e7e5e4"}`,
                  borderRadius: "4px",
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontWeight: i === 0 ? 600 : 400,
                  color: "#292524",
                }}>
                  {i === 0 && <span style={{ color: "#16a34a", marginRight: "6px" }}>★</span>}
                  {prob}
                </div>
              ))}
            </div>
          </RevealSection>
        )}

        {/* Quick Reference Strip */}
        <div style={{
          marginTop: "28px",
          padding: "16px",
          background: "#f5f5f4",
          borderRadius: "8px",
          border: "1px solid #e7e5e4",
        }}>
          <div style={{
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#999",
            marginBottom: "10px"
          }}>
            DECISION ROUTER — "I see X, so I use Y"
          </div>
          <div style={{ fontSize: "12px", lineHeight: 2, fontFamily: "'IBM Plex Mono', monospace", color: "#44403c" }}>
            {patterns.map((pat, i) => {
              const firstSignal = pat.signals[0] || pat.name;
              return (
                <div key={pat.id} style={{ display: "flex", gap: "8px" }}>
                  <span style={{ color: "#999", minWidth: "16px" }}>{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    {firstSignal} <span style={{ color: "#dc2626", fontWeight: 600 }}>→ {pat.name}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Add Pattern Modal */}
      {showAddModal && (
        <AddPatternModal
          onAdd={handleAdd}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <div style={{
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "#a8a29e",
        marginBottom: "8px",
      }}>
        {title}
      </div>
      {children}
    </div>
  );
}

function RevealSection({ title, show, onToggle, children }) {
  return (
    <div style={{ marginBottom: "18px" }}>
      <button
        onClick={onToggle}
        style={{
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: show ? "#0a0a0a" : "#a8a29e",
          background: "none",
          border: "none",
          cursor: "pointer",
          marginBottom: "8px",
          fontFamily: "'IBM Plex Mono', monospace",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span style={{ fontSize: "8px", transition: "transform 0.15s", transform: show ? "rotate(90deg)" : "rotate(0deg)" }}>▶</span>
        {title}
      </button>
      {show && <div style={{ animation: "fadeIn 0.15s" }}>{children}</div>}
    </div>
  );
}

function IOBox({ label, content, color }) {
  return (
    <div style={{
      flex: 1,
      minWidth: "200px",
      padding: "10px 14px",
      background: "#fff",
      border: "1px solid #e7e5e4",
      borderRadius: "6px",
      borderLeft: `3px solid ${color}`,
    }}>
      <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", color, marginBottom: "4px" }}>
        {label}
      </div>
      <div style={{ fontSize: "13px", fontFamily: "'IBM Plex Sans', sans-serif", color: "#292524" }}>
        {content}
      </div>
    </div>
  );
}

function QuizHint({ text }) {
  return (
    <div style={{
      marginTop: "8px",
      fontSize: "12px",
      fontStyle: "italic",
      color: "#a8a29e",
      fontFamily: "'IBM Plex Sans', sans-serif",
    }}>
      {text}
    </div>
  );
}
