"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { PeekingAgent } from "@/components/paper/agent-face";
import { Check, Copy } from "lucide-react";
import { useCallback, useState } from "react";

import {
  GitHubIcon,
  GmailIcon,
  LinkedInIcon,
} from "@/components/icons/social-icons";
import { contactLinks, siteConfig } from "@/lib/site";

const iconMap = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Gmail: GmailIcon,
} as const;

function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }, [email]);

  return (
    <motion.button
      type="button"
      onClick={copyEmail}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      className="font-heading inline-flex cursor-pointer items-center gap-2.5 self-start bg-[#22262b] px-6 pb-3.5 pt-4 text-lg leading-none text-[#fcf8ea] transition-colors hover:bg-[#fcf8ea] hover:text-[#22262b] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#22262b]"
      aria-label={copied ? "Email copied" : "Copy email address"}
    >
      {copied ? (
        <>
          <Check className="-mt-1 size-5" aria-hidden />
          Copied!
        </>
      ) : (
        <>
          <Copy className="-mt-1 size-5" aria-hidden />
          Copy email
        </>
      )}
    </motion.button>
  );
}

export function ContactFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto">
      <div
        className="relative overflow-hidden bg-crayon-mustard text-[#22262b]"
        style={{ backgroundImage: "url(/paper/wall.webp)", backgroundSize: "cover" }}
      >
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 pt-16 lg:grid-cols-2 lg:px-10 lg:pt-20">
          <div className="relative z-10 pb-2 lg:pb-20">
            <h2 className="font-heading text-6xl uppercase leading-none lg:text-[5.25rem]">
              Reach out!
            </h2>
            <p className="mt-5 max-w-md text-xl leading-relaxed">
              I&apos;m always happy to talk about my research, and I&apos;m open to
              new opportunities.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <CopyEmailButton email={siteConfig.email} />
              <ul className="flex flex-wrap gap-x-7 gap-y-3">
                {contactLinks.map((link) => {
                  const Icon = iconMap[link.label];
                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-2 py-2 text-lg underline decoration-2 underline-offset-6 hover:decoration-4"
                      >
                        <Icon className="size-5" />
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <PeekingAgent className="relative min-h-[15rem] sm:min-h-[19rem]" />
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-7xl flex-wrap justify-between gap-x-8 gap-y-1 px-6 py-6 text-foreground/75 lg:px-10">
        <p>
          © {year} {siteConfig.name}
        </p>
        <p>Press ⌘K to jump around, or type “rhea”</p>
      </div>
    </footer>
  );
}
