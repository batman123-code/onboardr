export const siteConfig = {
  name: "Onboardr",
  tagline: "Your codebase finally explains itself.",
  description:
    "AI-powered onboarding for massive repositories using whole-codebase reasoning.",
  url: "https://onboardr.dev",
  ogImage: "/og.png",
  twitter: "@onboardr",
  github: "https://github.com/onboardr",
} as const;

export const navigation = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/features" },
  { name: "Demo", href: "/demo" },
  { name: "Architecture", href: "/architecture" },
  { name: "Experience", href: "/experience" },
  { name: "Visualizer", href: "/visualizer" },
  { name: "Labs", href: "/labs" },
  { name: "About", href: "/about" },
] as const;
