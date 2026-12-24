import "@fontsource-variable/geist";
import "./globals.css";

export const metadata = {
  title: "Akhil Anand | Full-stack developer",
  description: "Selected projects, tools and engineering decisions by Akhil Anand.",
};

// Apply the saved scheme before the first paint, including on GitHub Pages.
const restoreTheme = `
  try {
    const theme = localStorage.getItem("portfolio-theme");
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
