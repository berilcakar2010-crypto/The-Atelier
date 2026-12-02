/**
 * Authoring helpers for the Programming Fundamentals notes.
 *
 * - `r` is String.raw, except that an escaped backtick (\`) becomes a plain
 *   backtick, so inline `code` can be written inside raw templates.
 * - `py` turns a raw template into a fenced Python block. Code is kept
 *   verbatim (backslashes included). A block may end with
 *   "# Output:" followed by commented lines: the verification script runs
 *   every block and compares its printed output with those lines.
 *   A first line "# not run" marks a block that is shown but not executed
 *   (for example one that waits for keyboard input).
 * - `sh` is the same for shell sessions (Git); these are run in a scratch
 *   repository by the verification script.
 */
type Tag = (s: TemplateStringsArray, ...v: unknown[]) => string;

export const r: Tag = (s, ...v) => String.raw(s, ...v).replace(/\\`/g, '`');

const fence = (lang: string): Tag => (s, ...v) => '```' + lang + '\n' + String.raw(s, ...v).replace(/^\n+|\s+$/g, '') + '\n```';

export const py = fence('python');
export const sh = fence('sh');
