import { ArrowUp } from "lucide-react";
import { email, github } from "@/lib/portfolio";

export function Contact() {
  return (
    <footer id="contact" className="border-t py-16">
      <h2>Let’s talk<span className="text-orange-600">.</span></h2>
      <a className="text-[clamp(1rem,4vw,4rem)] tracking-tight underline underline-offset-8" href={"mailto:"+email}>{email} ↗</a>
      <div className="mt-24 flex justify-between border-t pt-6"><a href={github}>GitHub ↗</a><a href="#top" className="flex gap-2">Back to top <ArrowUp/></a></div>
    </footer>
  );
}
