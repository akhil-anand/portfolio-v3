import "@fontsource-variable/geist";
import "./globals.css";

export const metadata = {
  title: "Akhil Anand | Full-stack developer",
  description: "Selected projects, tools and engineering decisions by Akhil Anand.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
