/**
 * Parses an index card string into a pattern object.
 *
 * Expected format:
 * PATTERN NAME
 * ───────────────────────────
 * Signal:    [2-3 trigger words/phrases]
 * I/O:       [Input shape] → [Output shape]
 * Core Idea: [ONE sentence]
 * Skeleton:  [5-8 lines of Python pseudocode]
 * Twist →:   [Change X and it becomes Pattern Y]
 */
export function parseIndexCard(text) {
  const lines = text.trim().split("\n");

  // Line 0 = pattern name
  const name = lines[0].trim();

  // Skip separator line (─────)
  // Parse remaining labeled fields
  let signal = "";
  let io = "";
  let core = "";
  let skeleton = "";
  let twist = "";

  let currentField = null;
  const fieldLines = { signal: [], io: [], core: [], skeleton: [], twist: [] };

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];

    // Skip separator lines
    if (/^[─\-═]{3,}$/.test(line.trim())) continue;

    // Detect field labels
    const labelMatch = line.match(/^(Signal|I\/O|Core\s*Idea|Skeleton|Twist\s*→?)\s*:\s*(.*)/i);
    if (labelMatch) {
      const label = labelMatch[1].toLowerCase().replace(/\s+/g, "");
      if (label.startsWith("signal")) currentField = "signal";
      else if (label.startsWith("i/o") || label.startsWith("io")) currentField = "io";
      else if (label.startsWith("core")) currentField = "core";
      else if (label.startsWith("skeleton")) currentField = "skeleton";
      else if (label.startsWith("twist")) currentField = "twist";

      const rest = labelMatch[2].trim();
      if (rest) fieldLines[currentField].push(rest);
    } else if (currentField) {
      fieldLines[currentField].push(line);
    }
  }

  signal = fieldLines.signal.join(" ").trim();
  io = fieldLines.io.join(" ").trim();
  core = fieldLines.core.join(" ").trim();
  skeleton = fieldLines.skeleton.join("\n").trim();
  twist = fieldLines.twist.join(" ").trim();

  // Parse signals into array (comma or semicolon separated, or quoted phrases)
  const signals = parseSignals(signal);

  // Parse I/O into input/output
  const ioParts = io.split("→").map((s) => s.trim());
  const ioObj = {
    input: ioParts[0] || "",
    output: ioParts.slice(1).join("→").trim() || "",
  };

  // Parse twists (semicolon separated or "Change X → Pattern Y" patterns)
  const twists = parseTwists(twist);

  return {
    name,
    freq: "—",
    signals,
    io: ioObj,
    core,
    skeleton,
    twists,
    problems: [],
  };
}

function parseSignals(raw) {
  if (!raw) return [];
  // Try splitting by comma or semicolon
  const parts = raw.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
  if (parts.length > 1) return parts;
  // If no delimiters, try quoted phrases
  const quoted = [...raw.matchAll(/"([^"]+)"/g)].map((m) => `"${m[1]}"`);
  if (quoted.length > 0) return quoted;
  // Fallback: whole string as one signal
  return [raw];
}

function parseTwists(raw) {
  if (!raw) return [];
  // Try splitting by semicolons for multiple twists
  const parts = raw.split(";").map((s) => s.trim()).filter(Boolean);
  return parts.map((part) => {
    // Try "Change X → becomes Y" or "X → Y" or "X and it becomes Y"
    const arrowMatch = part.match(/(.+?)(?:→|->|and it becomes|becomes)\s*(.+)/i);
    if (arrowMatch) {
      return {
        change: arrowMatch[1].replace(/^change\s*/i, "").trim(),
        becomes: arrowMatch[2].trim(),
      };
    }
    return { change: part, becomes: "" };
  });
}
