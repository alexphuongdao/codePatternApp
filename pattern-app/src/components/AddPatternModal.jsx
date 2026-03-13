import { useState } from "react";
import { parseIndexCard } from "../utils/parseIndexCard";

const PLACEHOLDER = `PATTERN NAME
───────────────────────────
Signal:    "keyword1", "keyword2", "keyword3"
I/O:       [Input shape] → [Output shape]
Core Idea: ONE sentence — why this works
Skeleton:  def solve(nums):
               # 5-8 lines of pseudocode
               pass
Twist →:   Change X and it becomes Pattern Y; Change A and it becomes Pattern B`;

export default function AddPatternModal({ onAdd, onClose }) {
  const [mode, setMode] = useState("card"); // "card" or "form"
  const [cardText, setCardText] = useState("");
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");

  // Form mode state
  const [form, setForm] = useState({
    name: "",
    freq: "—",
    signals: "",
    ioInput: "",
    ioOutput: "",
    core: "",
    skeleton: "",
    twists: "",
    problems: "",
  });

  const handleParseCard = () => {
    if (!cardText.trim()) {
      setError("Paste your index card first.");
      return;
    }
    try {
      const parsed = parseIndexCard(cardText);
      if (!parsed.name) {
        setError("Could not parse pattern name from the first line.");
        return;
      }
      setPreview(parsed);
      setError("");
    } catch {
      setError("Failed to parse card. Check the format.");
    }
  };

  const handleSubmitCard = () => {
    if (preview) {
      onAdd(preview);
    }
  };

  const handleSubmitForm = () => {
    if (!form.name.trim()) {
      setError("Pattern name is required.");
      return;
    }
    const pattern = {
      name: form.name.trim(),
      freq: form.freq || "—",
      signals: form.signals
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      io: {
        input: form.ioInput.trim(),
        output: form.ioOutput.trim(),
      },
      core: form.core.trim(),
      skeleton: form.skeleton,
      twists: form.twists
        .split(";")
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => {
          const parts = t.split("→").map((s) => s.trim());
          return { change: parts[0] || "", becomes: parts.slice(1).join("→") || "" };
        }),
      problems: form.problems
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    onAdd(pattern);
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "20px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: "12px",
          width: "100%",
          maxWidth: "680px",
          maxHeight: "90vh",
          overflow: "auto",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          fontFamily: "'IBM Plex Mono', 'SF Mono', monospace",
        }}
      >
        {/* Modal Header */}
        <div style={{
          padding: "20px 24px 14px",
          borderBottom: "1px solid #e5e5e5",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <div>
            <div style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              fontSize: "18px",
              fontWeight: 700,
              color: "#0a0a0a",
            }}>
              Add New Pattern
            </div>
            <div style={{
              fontSize: "11px",
              color: "#999",
              marginTop: "2px",
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}>
              Paste an index card or fill the form manually
            </div>
          </div>
          <button onClick={onClose} style={{
            background: "none",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
            color: "#999",
            padding: "4px 8px",
          }}>✕</button>
        </div>

        {/* Mode Toggle */}
        <div style={{ display: "flex", gap: "4px", padding: "14px 24px 0" }}>
          {[
            { key: "card", label: "📋 PASTE INDEX CARD" },
            { key: "form", label: "📝 MANUAL FORM" },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => { setMode(key); setError(""); setPreview(null); }}
              style={{
                padding: "6px 14px",
                fontSize: "11px",
                fontWeight: mode === key ? 700 : 500,
                color: mode === key ? "#0a0a0a" : "#666",
                background: mode === key ? "#fff" : "transparent",
                border: mode === key ? "1px solid #d1d1d1" : "1px solid transparent",
                borderRadius: "6px",
                cursor: "pointer",
                fontFamily: "'IBM Plex Mono', monospace",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div style={{ padding: "16px 24px 24px" }}>
          {error && (
            <div style={{
              padding: "8px 12px",
              marginBottom: "12px",
              background: "#fef2f2",
              border: "1px solid #fca5a5",
              borderRadius: "6px",
              fontSize: "12px",
              color: "#991b1b",
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}>
              {error}
            </div>
          )}

          {mode === "card" && !preview && (
            <>
              <textarea
                value={cardText}
                onChange={(e) => setCardText(e.target.value)}
                placeholder={PLACEHOLDER}
                style={{
                  width: "100%",
                  minHeight: "260px",
                  padding: "14px",
                  fontSize: "12.5px",
                  lineHeight: 1.6,
                  fontFamily: "'IBM Plex Mono', monospace",
                  border: "1px solid #e7e5e4",
                  borderRadius: "6px",
                  background: "#fafaf9",
                  color: "#1a1a1a",
                  resize: "vertical",
                  outline: "none",
                }}
              />
              <button
                onClick={handleParseCard}
                style={{
                  marginTop: "12px",
                  padding: "10px 20px",
                  fontSize: "12px",
                  fontWeight: 600,
                  fontFamily: "'IBM Plex Mono', monospace",
                  color: "#fff",
                  background: "#0a0a0a",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  width: "100%",
                }}
              >
                PARSE CARD →
              </button>
            </>
          )}

          {mode === "card" && preview && (
            <>
              <div style={{
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#059669",
                marginBottom: "10px",
              }}>
                ✓ PREVIEW — Confirm this looks right
              </div>
              <PreviewCard pattern={preview} />
              <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
                <button
                  onClick={handleSubmitCard}
                  style={{
                    flex: 1,
                    padding: "10px 20px",
                    fontSize: "12px",
                    fontWeight: 600,
                    fontFamily: "'IBM Plex Mono', monospace",
                    color: "#fff",
                    background: "#059669",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  ✓ ADD PATTERN
                </button>
                <button
                  onClick={() => setPreview(null)}
                  style={{
                    padding: "10px 20px",
                    fontSize: "12px",
                    fontWeight: 600,
                    fontFamily: "'IBM Plex Mono', monospace",
                    color: "#666",
                    background: "#fff",
                    border: "1px solid #d1d1d1",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  ← EDIT
                </button>
              </div>
            </>
          )}

          {mode === "form" && (
            <>
              <FormField label="Pattern Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <FormSelect label="Frequency" value={form.freq} onChange={(v) => setForm({ ...form, freq: v })}
                options={["—", "Very High", "High", "Medium-High", "Medium", "Low"]} />
              <FormField label="Signals (comma-separated)" value={form.signals} onChange={(v) => setForm({ ...form, signals: v })}
                placeholder={'"keyword1", "keyword2", "keyword3"'} />
              <FormField label="Input Shape" value={form.ioInput} onChange={(v) => setForm({ ...form, ioInput: v })}
                placeholder="Array or String + constraint" />
              <FormField label="Output Shape" value={form.ioOutput} onChange={(v) => setForm({ ...form, ioOutput: v })}
                placeholder="Length, count, or the result itself" />
              <FormField label="Core Idea (one sentence)" value={form.core} onChange={(v) => setForm({ ...form, core: v })} multiline />
              <FormField label="Skeleton (pseudocode)" value={form.skeleton} onChange={(v) => setForm({ ...form, skeleton: v })} multiline tall />
              <FormField label="Twists (semicolon-separated: Change → Becomes)" value={form.twists} onChange={(v) => setForm({ ...form, twists: v })} multiline
                placeholder="exact K distinct → atMost(K) − atMost(K−1) trick; fixed-size window → simpler slide" />
              <FormField label="Practice Problems (one per line)" value={form.problems} onChange={(v) => setForm({ ...form, problems: v })} multiline
                placeholder={"Problem Name (LC 123)\nAnother Problem (LC 456)"} />

              <button
                onClick={handleSubmitForm}
                style={{
                  marginTop: "12px",
                  padding: "10px 20px",
                  fontSize: "12px",
                  fontWeight: 600,
                  fontFamily: "'IBM Plex Mono', monospace",
                  color: "#fff",
                  background: "#059669",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  width: "100%",
                }}
              >
                ✓ ADD PATTERN
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function PreviewCard({ pattern }) {
  const p = pattern;
  return (
    <div style={{
      padding: "14px 16px",
      background: "#fafaf9",
      border: "1px solid #e7e5e4",
      borderRadius: "8px",
      fontSize: "12.5px",
      lineHeight: 1.8,
      fontFamily: "'IBM Plex Mono', monospace",
    }}>
      <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "8px", fontFamily: "'IBM Plex Sans', sans-serif" }}>
        {p.name}
      </div>
      <div><span style={{ color: "#999" }}>Signal:</span> {p.signals.join(", ") || "—"}</div>
      <div><span style={{ color: "#999" }}>I/O:</span> {p.io.input} → {p.io.output}</div>
      <div><span style={{ color: "#999" }}>Core:</span> {p.core || "—"}</div>
      {p.skeleton && (
        <pre style={{
          marginTop: "8px",
          padding: "10px",
          background: "#1a1a1a",
          color: "#e5e5e5",
          borderRadius: "4px",
          fontSize: "11.5px",
          lineHeight: 1.5,
          overflow: "auto",
        }}>
          {p.skeleton}
        </pre>
      )}
      {p.twists.length > 0 && (
        <div style={{ marginTop: "6px" }}>
          <span style={{ color: "#999" }}>Twists:</span>
          {p.twists.map((t, i) => (
            <div key={i} style={{ marginLeft: "12px", fontSize: "12px" }}>
              <span style={{ color: "#dc2626" }}>IF</span> {t.change} <span style={{ color: "#dc2626" }}>→</span> {t.becomes}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FormField({ label, value, onChange, placeholder, multiline, tall }) {
  const common = {
    width: "100%",
    padding: "8px 12px",
    fontSize: "12.5px",
    fontFamily: "'IBM Plex Mono', monospace",
    border: "1px solid #e7e5e4",
    borderRadius: "4px",
    background: "#fafaf9",
    color: "#1a1a1a",
    outline: "none",
  };

  return (
    <div style={{ marginBottom: "10px" }}>
      <div style={{
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "#a8a29e",
        marginBottom: "4px",
      }}>
        {label}
      </div>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{ ...common, minHeight: tall ? "140px" : "70px", resize: "vertical", lineHeight: 1.6 }}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={common}
        />
      )}
    </div>
  );
}

function FormSelect({ label, value, onChange, options }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <div style={{
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "#a8a29e",
        marginBottom: "4px",
      }}>
        {label}
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          padding: "8px 12px",
          fontSize: "12.5px",
          fontFamily: "'IBM Plex Mono', monospace",
          border: "1px solid #e7e5e4",
          borderRadius: "4px",
          background: "#fafaf9",
          color: "#1a1a1a",
          outline: "none",
        }}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
