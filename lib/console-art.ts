// Console Easter Egg — ASCII art in browser console
export function initConsoleArt() {
  if (typeof window === "undefined") return;

  const art = `
%c╔══════════════════════════════════════╗
║                                      ║
║       ██████╗ ██╗████████╗           ║
║      ██╔════╝ ██║╚══██╔══╝           ║
║      ██║  ███╗██║   ██║              ║
║      ██║   ██║██║   ██║              ║
║      ╚██████╔╝██║   ██║              ║
║       ╚═════╝ ╚═╝   ╚═╝              ║
║                                      ║
║      ██╗    ██╗██████╗  █████╗ ██████╗██████╗ ███████╗██████╗  ║
║      ██║    ██║██╔══██╗██╔══██╗██╔════╝██╔══██╗██╔════╝██╔══██╗ ║
║      ██║ █╗ ██║██████╔╝███████║██║     ██████╔╝█████╗  ██║  ██║ ║
║      ██║███╗██║██╔══██╗██╔══██║██║     ██╔══██╗██╔══╝  ██║  ██║ ║
║      ╚███╔███╔╝██║  ██║██║  ██║╚██████╗██║  ██║███████╗██████╔╝ ║
║       ╚══╝╚══╝ ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═════╝  ║
║                                      ║
║   Your Year in Code. Visualized.     ║
║   Built with Next.js + GitHub API    ║
║                                      ║
╚══════════════════════════════════════╝
`;

  console.log(
    art,
    "color: #635bff; font-family: monospace; font-size: 10px; line-height: 1.2;"
  );

  console.log(
    "%c👀 Looking for bugs? DM us on GitHub. We buy coffee for contributors.",
    "color: #a0a0a0; font-style: italic; font-size: 12px;"
  );
}
