import { Project, SkillCategory, Service, Testimonial } from './types';

export const HERO_DATA = {
  name: "Wajid Hussain",
  role: "Professional Web Developer & Designer",
  valueProp: "I build fast, modern websites that help businesses get more customers.",
  email: "wajidhussain.dev@gmail.com",
  phone: "923489077329",
  linkedin: "https://www.linkedin.com/in/wajid-hussain-73a15a3aa/"
};

export const WHY_ME_POINTS = [
  {
    title: "Fast-loading websites",
    description: "Lightning performance improves user retention and SEO ranking.",
    icon: "⚡"
  },
  {
    title: "Mobile-first design",
    description: "Optimized experiences for the majority of your users on smartphones.",
    icon: "📱"
  },
  {
    title: "Secure & clean code",
    description: "Enterprise-standard development that is safe, scalable, and easy to maintain.",
    icon: "🔒"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS", "Bootstrap", "Responsive Design"]
  },
  {
    title: "CMS & eCommerce",
    skills: ["WordPress", "Shopify", "WooCommerce", "Liquid", "Headless CMS"]
  },
  {
    title: "Growth & Other",
    skills: ["SEO Basics", "Website Speed Optimization", "Git & GitHub", "Hosting & Domain Setup"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Premium Wild Morels - Local Business",
    type: "Business",
    overview: "A professional website designed for a local plumbing business to attract new customers and generate service inquiries.",
    problem: "The business had no online presence and was losing customers to competitors.",
    solution: "I designed a responsive website with clear service sections and strong call-to-action buttons.",
    features: ["Responsive design", "Fast page load", "Contact form", "SEO-friendly structure", "Clear CTA buttons"],
    techStack: ["HTML", "CSS", "JavaScript", "WordPress"],
    liveUrl: "https://premiumwildmorels.com/",
    githubUrl: "#",
    imageUrl: "public/images/Premium Wild Morels.png"
  },
  {
    id: "2",
    title: "Esty Store - Modern eCommerce",
    type: "eCommerce",
    overview: "A custom headless-inspired storefront with optimized product filtering and modern UI.",
    problem: "Generic store themes were too slow for high conversion rates.",
    solution: "A custom eCommerce store with secure payments and easy inventory management.",
    features: ["Custom UI", "Advanced Filtering", "Instant Search", "High-res Imagery"],
    techStack: ["React", "Tailwind CSS", "Next.js"],
    liveUrl: "https://esty-two.vercel.app/",
    githubUrl: "#",
    imageUrl: "public/images/Esty E-commerse store.png"
  },
  {
    id: "3",
    title: "LB-Devolpers  Portfolio",
    type: "Landing Page",
    overview: "Marketing site for a digital banking startup focusing on trust and high-speed data presentation.",
    problem: "Low sign-up rates due to complex explanations.",
    solution: "A streamlined landing page with a single conversion focus.",
    features: ["Scroll Animations", "A/B Tested Headers", "Social Proof Grid"],
    techStack: ["React", "Framer Motion", "Netlify"],
    liveUrl: "https://lbdevolpers.netlify.app/",
    githubUrl: "#",
    imageUrl: "public/images/LB-Devolpers A Portfolio.png"
  }
];

export const SERVICES: Service[] = [
  {
    title: "Business Website Development",
    description: "Professional websites that build authority and trust for your local or global brand.",
    outcomes: ["Better conversion", "Professional image", "Scalable foundation"]
  },
  {
    title: "eCommerce Website Setup",
    description: "End-to-end store creation that makes selling online seamless and profitable.",
    outcomes: ["Higher sales", "Secure payments", "Easy inventory management"]
  },
  {
    title: "Website Speed Optimization",
    description: "Turning slow, clunky websites into blazing fast experiences that Google loves.",
    outcomes: ["Lower bounce rate", "Better SEO", "Improved UX"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Suhail Ahmed",
    role: "Client",
    content: "Wajid delivered a clean and professional website exactly as promised. Communication was excellent.",
    isDemo: true
  }
];
