"use client"

import { useCallback, useRef, useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  Code, 
  Smartphone, 
  BarChart3, 
  Lock, 
  Globe,
  ChevronDown,
  Star,
  Users,
  CheckCircle
} from "lucide-react"

import { Navbar } from "@/components/shared/navbar"
import { Button } from "@/components/ui/button"
import { AuthOptions } from "@/components/landing/auth-options"

export default function Page() {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [scrollPosition, setScrollPosition] = useState(0)
  const panelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleEnter = useCallback(() => {
    setOpen(true)
    requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    })
  }, [])

  const handleLogout = useCallback(() => {
    try {
      localStorage.removeItem("proton_user")
      localStorage.removeItem("proton_privkey")
      localStorage.removeItem("proton_pk")
    } catch {}
    router.refresh()
  }, [router])

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const staggerChildren = {
    visible: { 
      transition: { 
        staggerChildren: 0.1 
      } 
    }
  }

  return (
    <main className="min-h-dvh bg-white overflow-hidden">
      <Navbar />
      
      {/* Animated background elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-100 rounded-full blur-3xl opacity-30 animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-30 animate-pulse-slow delay-1000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24 md:py-32">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div 
            className="space-y-6"
            initial="hidden"
            animate="visible"
            variants={staggerChildren}
          >
            <motion.div variants={fadeIn} className="inline-flex items-center rounded-full bg-red-100 px-4 py-1 text-sm font-medium text-red-700 mb-2">
              <Zap className="w-4 h-4 mr-2" /> Next-gen crypto wallet
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-pretty text-4xl font-bold leading-tight text-slate-900 md:text-5xl lg:text-6xl">
              Secure Crypto Management <span className="text-red-600">Reimagined</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-pretty text-lg text-slate-600 max-w-md">
              Proton Wallet offers a clean, modern crypto experience with enterprise-grade security. 
              Manage assets, swap tokens, and explore web3 with confidence.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                onClick={handleEnter}
                aria-expanded={open}
                className="bg-red-600 px-8 text-white hover:bg-red-700 group"
              >
                Get Started <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Link href="#features" className="flex items-center text-sm font-medium text-slate-700 hover:text-red-600 transition-colors">
                Explore Features <ChevronDown className="ml-1 h-4 w-4" />
              </Link>
            </motion.div>
            
            <motion.div variants={fadeIn} className="flex items-center pt-4 gap-6 text-sm text-slate-500">
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" /> 10,000+ Users
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 mr-1 fill-yellow-400 text-yellow-400" /> 4.9/5 Rating
              </div>
              <div className="flex items-center">
                <Globe className="h-4 w-4 mr-1" /> Global Access
              </div>
            </motion.div>
          </motion.div>

          {/* Animated card mockup */}
          <motion.div 
            className="order-first md:order-last"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
          >
            <div className="relative rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-2xl shadow-red-500/10">
              <div className="absolute -top-3 left-6 h-3 w-24 rounded-t-lg bg-slate-300"></div>
              
              <div className="rounded-2xl border bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-7 w-32 rounded-lg bg-gradient-to-r from-slate-100 to-slate-200 animate-pulse"></div>
                  <div className="h-7 w-20 rounded-lg bg-red-100 animate-pulse"></div>
                </div>
                
                <div className="space-y-4">
                  <div className="h-12 w-full rounded-lg bg-gradient-to-r from-slate-50 to-slate-100 animate-pulse delay-100"></div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <motion.div 
                        key={i}
                        className="h-16 rounded-xl bg-slate-50 border border-slate-100"
                        whileHover={{ scale: 1.03, backgroundColor: "#fef2f2" }}
                        transition={{ duration: 0.2 }}
                      ></motion.div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-6 flex justify-center">
                  <div className="h-2 w-24 rounded-full bg-slate-200"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Logo Marquee */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="py-10 bg-slate-50/50 border-y border-slate-100 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-center text-sm font-medium text-slate-500 mb-6">Trusted by developers worldwide</p>
          
          <div className="flex justify-center items-center space-x-12 opacity-60">
            <motion.div
              animate={{ x: [0, -100] }}
              transition={{ 
                x: { repeat: Infinity, duration: 20, ease: "linear" },
              }}
              className="flex space-x-12"
            >
              {["Solana", "Ethereum", "Binance", "Polygon", "Avalanche", "Cosmos"].map((chain, i) => (
                <div key={i} className="text-lg font-bold text-slate-700 min-w-max">{chain}</div>
              ))}
              {["Solana", "Ethereum", "Binance", "Polygon", "Avalanche", "Cosmos"].map((chain, i) => (
                <div key={`dup-${i}`} className="text-lg font-bold text-slate-700 min-w-max">{chain}</div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Options Panel */}
      <section ref={panelRef} className="mx-auto max-w-4xl px-4 py-16" aria-label="Get started options">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="grid gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-100"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Get started with Proton</h2>
                  <p className="text-sm text-slate-600 mt-1">Choose your sign-in method. Your keys stay secure on-device.</p>
                </div>
                <div className="flex gap-2">
                  <Link href="/wallet">
                    <Button variant="outline" className="gap-2">
                      Open Demo <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button variant="ghost" onClick={handleLogout}>
                    Clear Session
                  </Button>
                </div>
              </div>

              {/* Three options: Google, Create Wallet, Import Key */}
              <AuthOptions />

              <div className="mt-2 text-xs text-slate-500 flex items-center">
                <Lock className="h-3 w-3 mr-1" /> 
                Prefer tailored controls? Set your experience level in{" "}
                <Link href="/settings" className="text-red-600 underline underline-offset-2 ml-1">
                  Settings
                </Link>
                .
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-20">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-slate-900">Why Choose Proton Wallet?</h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Built with cutting-edge technology and user experience at its core
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 group hover:shadow-lg transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center p-3 rounded-xl bg-red-100 text-red-600 mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-lg text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-20 bg-slate-50 rounded-3xl">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-slate-900">How Proton Works</h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Getting started with secure crypto management has never been easier
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-2/3 w-full h-0.5 bg-slate-200"></div>
              )}
              
              <div className="relative bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="absolute -top-4 -left-4 h-8 w-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
                  {i + 1}
                </div>
                <div className="text-xs font-semibold text-red-600 mb-2">{step.label}</div>
                <div className="font-medium text-slate-900 mb-2">{step.title}</div>
                <p className="text-sm text-slate-600">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerChildren}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm"
            >
              <div className="text-3xl font-bold text-red-600 mb-2">{stat.value}</div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-slate-900">What Our Users Say</h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Join thousands of satisfied users who trust Proton with their crypto assets
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
            >
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, starIndex) => (
                  <Star 
                    key={starIndex} 
                    className={`h-4 w-4 ${starIndex < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`} 
                  />
                ))}
              </div>
              <p className="text-slate-600 text-sm mb-4">"{testimonial.text}"</p>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold mr-3">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-slate-900">{testimonial.name}</div>
                  <div className="text-xs text-slate-500">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-4xl px-4 py-20">
        <motion.div 
          className="rounded-3xl bg-gradient-to-r from-red-600 to-red-700 p-10 text-center text-white"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of users who trust Proton Wallet for secure, seamless crypto management
          </p>
          <Button 
            size="lg" 
            className="bg-white text-red-600 hover:bg-slate-100 px-8 font-medium"
            onClick={handleEnter}
          >
            Create Your Wallet Now
          </Button>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-20">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <p className="text-slate-600 mt-4">
            Everything you need to know about Proton Wallet
          </p>
        </motion.div>

        <motion.div 
          className="divide-y rounded-2xl border bg-white shadow-sm"
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {faqs.map((faq, i) => (
            <motion.div key={i} variants={fadeIn} className="group">
              <details className="p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
                  <span>{faq.question}</span>
                  <span className="text-slate-500 group-open:rotate-180 transition-transform duration-200">
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </summary>
                <p className="mt-4 text-sm text-slate-600">{faq.answer}</p>
              </details>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Logo />
                <span className="font-semibold">Proton Wallet</span>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                The modern crypto wallet for secure asset management and seamless transactions.
              </p>
              <div className="flex gap-3">
                {['twitter', 'github', 'discord'].map((social) => (
                  <div key={social} className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center cursor-pointer hover:bg-slate-200 transition-colors">
                    <div className="h-4 w-4 bg-slate-400 rounded-sm"></div>
                  </div>
                ))}
              </div>
            </div>
            
            {footerLinks.map((section, i) => (
              <div key={i}>
                <h3 className="font-semibold text-slate-900 mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <Link href={link.href} className="text-sm text-slate-600 hover:text-red-600 transition-colors">
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-slate-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-600">© {new Date().getFullYear()} Proton Wallet. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="text-sm text-slate-600 hover:text-red-600">Privacy Policy</Link>
              <Link href="#" className="text-sm text-slate-600 hover:text-red-600">Terms of Service</Link>
              <Link href="#" className="text-sm text-slate-600 hover:text-red-600">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

// Data arrays
const features = [
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Self-Custody Security",
    description: "Your keys are generated and stored locally. Never exposed to servers or third parties."
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: "Lightning Fast",
    description: "Experience blazing fast transactions with optimized blockchain interactions."
  },
  {
    icon: <Code className="h-6 w-6" />,
    title: "Developer Friendly",
    description: "Comprehensive APIs and SDKs for seamless integration with your dApps."
  },
  {
    icon: <Smartphone className="h-6 w-6" />,
    title: "Cross-Platform",
    description: "Access your wallet from any device with our responsive web and mobile apps."
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: "Portfolio Analytics",
    description: "Track performance, gains, and losses with detailed visual analytics."
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: "Multi-Chain Support",
    description: "Manage assets across multiple blockchains from a single interface."
  }
]

const steps = [
  {
    label: "STEP 1",
    title: "Choose Your Method",
    description: "Sign in with Google, create a new wallet, or import existing keys securely."
  },
  {
    label: "STEP 2",
    title: "Fund Your Wallet",
    description: "Copy your address or scan QR code to receive funds from any exchange."
  },
  {
    label: "STEP 3",
    title: "Start Managing Assets",
    description: "Send, receive, swap tokens and explore the web3 ecosystem with ease."
  }
]

const stats = [
  { value: "10K+", label: "Active Users" },
  { value: "99.9%", label: "Uptime" },
  { value: "12", label: "Blockchains" },
  { value: "≤1s", label: "Avg. Response" }
]

const testimonials = [
  {
    text: "Proton Wallet completely changed how I interact with DeFi. The interface is intuitive and security features give me peace of mind.",
    rating: 5,
    name: "Alex Johnson",
    role: "DeFi Enthusiast"
  },
  {
    text: "As a developer, I appreciate the clean API and documentation. Integration was seamless and my users love the experience.",
    rating: 5,
    name: "Sarah Chen",
    role: "dApp Developer"
  },
  {
    text: "Finally a wallet that balances advanced features with simplicity. The portfolio tracking alone is worth it!",
    rating: 4,
    name: "Michael Torres",
    role: "Crypto Investor"
  }
]

const faqs = [
  {
    question: "Where are my keys stored?",
    answer: "In this demo, keys remain securely in your browser's local storage. For production deployments, you can integrate with our secure cloud storage or hardware wallet solutions."
  },
  {
    question: "Can I import an existing wallet?",
    answer: "Yes, absolutely! Use the 'Import Private Key' option in the authentication panel to bring your existing wallets into Proton."
  },
  {
    question: "Is Proton Wallet free to use?",
    answer: "Yes, Proton Wallet is completely free to use. We only charge minimal network fees for blockchain transactions, which go directly to network validators."
  },
  {
    question: "How secure is Proton Wallet?",
    answer: "We employ industry-standard security practices including local key generation, encrypted storage, and no server-side exposure of private keys. Always remember to keep your recovery phrase secure!"
  },
  {
    question: "Which blockchains are supported?",
    answer: "Currently, Proton supports Ethereum, Solana, Binance Smart Chain, Polygon, Avalanche, and several other EVM-compatible networks with more being added regularly."
  }
]

const footerLinks = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "#features" },
      { name: "Demo", href: "/wallet" },
      { name: "Security", href: "#" },
      { name: "Pricing", href: "#" }
    ]
  },
  {
    title: "Developers",
    links: [
      { name: "Documentation", href: "https://docs.lazorkit.com" },
      { name: "API Reference", href: "#" },
      { name: "GitHub", href: "https://github.com/lazor-kit/lazor-kit" },
      { name: "SDK", href: "#" }
    ]
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Contact", href: "#" }
    ]
  }
]

// Simple logo component (replace with your actual Logo component)
function Logo() {
  return (
    <div className="h-8 w-8 rounded-lg bg-red-600 flex items-center justify-center">
      <span className="text-white font-bold text-sm">P</span>
    </div>
  )
}