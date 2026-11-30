
import { Contacts, TopText } from '@/types/portfolioTypes';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

// Renders [label](url) segments in config text as links.
const withLinks = (text: string) =>
  text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <a
        key={i}
        href={m[2]}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4 hover:text-foreground"
      >
        {m[1]}
      </a>
    ) : (
      part
    );
  });

const HeroSection = ({
  topText,
  contacts,
}: {
  topText: TopText;
  contacts: Contacts;
}) => {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-20 pb-10">
      <div className="section-container flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-10">
        <div
          className="flex flex-col space-y-6 max-w-3xl animate-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Yohannes Tezera
          </h1>
          <h2 className="text-xl md:text-2xl font-medium text-muted-foreground">
            Software Developer specializing in
            <div className="mt-1 flex flex-wrap gap-2">
              {topText.stacks.map((stack: string, index: number) => (
                <span
                  key={index}
                  className="inline-block px-3 py-1 bg-secondary rounded-full text-secondary-foreground text-sm"
                >
                  {stack}
                </span>
              ))}
            </div>
          </h2>

          <div className="prose text-muted-foreground max-w-full">
            <p className="text-base md:text-lg">{withLinks(topText.personalIntroOne)}</p>
            <p className="text-base md:text-lg">{withLinks(topText.personalIntroTwo)}</p>
            <p className="mt-4 text-base font-medium">{topText.openTo}</p>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href={contacts.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-md transition-colors"
              aria-label="GitHub Profile"
            >
              <Github size={18} />
              <span>GitHub</span>
            </a>
            <a
              href={contacts.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-md transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={18} />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${contacts.email}`}
              className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-md transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
              <span>Email</span>
            </a>
            <a
              href={topText.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border border-primary/80 hover:bg-primary hover:text-primary-foreground rounded-md transition-colors"
              aria-label="Resume"
            >
              <ExternalLink size={18} />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <img
          src="/images/octave.jpg"
          alt="Yohannes Tezera"
          width={288}
          height={288}
          className="w-32 h-32 md:w-64 md:h-64 lg:w-72 lg:h-72 shrink-0 rounded-full object-cover ring-4 ring-secondary shadow-lg animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        />
      </div>
    </section>
  );
};

export default HeroSection;