import {
  CalendarDaysIcon,
  Wand2Icon,
  Share2Icon,
  ZapIcon,
  BarChart3Icon,
  HashIcon,
} from "lucide-react";

// Hero Section
export const stats = [
  { val: "12", label: "Scheduled" },
  { val: "48", label: "Published" },
  { val: "4", label: "Accounts" },
  { val: "3", label: "AI Rules" },
];

export const activities = [
  { text: "Post published to LinkedIn & Twitter", time: "2m ago" },
  { text: "AI replied to 3 comments", time: "15m ago" },
  { text: "New post scheduled for tomorrow 9am", time: "1h ago" },
];

// Features
export const features = [
  {
    icon: CalendarDaysIcon,
    title: "Smart Scheduling",
    description:
      "Queue posts across all platforms with a single click. Set it once and let us handle the rest.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: Wand2Icon,
    title: "AI Content Generator",
    description:
      "Generate on-brand captions and stunning images with our built-in AI. Never stare at a blank page again.",
    color: "bg-red-50 text-red-500",
  },

  {
    icon: BarChart3Icon,
    title: "Activity Dashboard",
    description:
      "Get a bird's eye view of all published posts, scheduled content, and engagement activity in one place.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: Share2Icon,
    title: "Multi-Platform",
    description:
      "Connect Twitter, LinkedIn, Facebook, and Instagram. Post everywhere from one unified workspace.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: ZapIcon,
    title: "Instant Publishing",
    description:
      "Need to go live now? Publish immediately or schedule for peak engagement times with full timezone support.",
    color: "bg-red-50 text-red-500",
  },
  {
    icon: HashIcon,
    title: "Hashtag Suggestions",
    description:
      "Get AI-powered hashtag suggestions to reach a wider audience.",
    color: "bg-red-50 text-red-500",
  },
];

// How it Works
export const steps = [
  {
    step: "01",
    title: "Connect Your Accounts",
    description:
      "Link your social profiles in seconds. We support Twitter, LinkedIn, Facebook, and Instagram.",
  },
  {
    step: "02",
    title: "Create or Generate Content",
    description:
      "Write your own post or let our AI craft a caption and image based on your prompt.",
  },
  {
    step: "03",
    title: "Schedule & Publish",
    description:
      "Pick a time, select your platforms, and hit schedule. We handle publishing automatically.",
  },
];

// Testimonials
export const testimonials = [
  {
    name: "Sarah K.",
    role: "Marketing Manager",
    avatar: "S",
    avatarBg: "from-red-400 to-pink-400",
    text: "Scheduler has saved our team 10+ hours a week. The AI composer is genuinely impressive — it writes content that sounds like us.",
  },
  {
    name: "Marcus L.",
    role: "Indie Creator",
    avatar: "M",
    avatarBg: "from-violet-400 to-purple-500",
    text: "I used to dread posting. Now I queue up a whole week of content in 20 minutes. The smart scheduling feature alone is worth it.",
  },
  {
    name: "Priya D.",
    role: "Startup Founder",
    avatar: "P",
    avatarBg: "from-sky-400 to-blue-500",
    text: "Finally a scheduler that's beautiful AND powerful. The clean dashboard makes it easy to see exactly what's going out and when.",
  },
];

// Pricing & Plans Section
export const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description:
      "Perfect for creators just getting started with social media automation.",
    features: [
      "2 social accounts",
      "10 scheduled posts/month",
      "AI content (5 credits/mo)",
      "Basic dashboard",
    ],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description:
      "Everything you need to grow and automate your social presence.",
    features: [
      "Unlimited accounts",
      "Unlimited scheduling",
      "AI content (200 credits/mo)",
      "Priority support",
    ],
    cta: "Start 14-day Free Trial",
    highlight: true,
  },
  {
    name: "Agency",
    price: "$79",
    period: "/month",
    description: "For teams and agencies managing multiple brands at scale.",
    features: [
      "Everything in Pro",
      "5 team members",
      "Unlimited AI credits",
      "Custom AI personas",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];


// Footer
export const footerLinks = {
    Product: ["Features", "How it works", "Pricing", "Changelog"],
    Company: ["About", "Blog", "Careers", "Press"],
    Legal: ["Privacy", "Terms", "Security", "Cookies"],
};
