"use client"

import React, { useState } from "react"
import Image from "next/image"
import {
  Phone, Mail, MapPin, Clock, Shield, Award, CheckCircle,
  Star, Menu, X, ChevronRight, Droplets, Sparkles, Sun, TreePine,
  AlertTriangle, Send
} from "lucide-react"

const WEBHOOK_URL = "https://seanpro.app.n8n.cloud/webhook/guttersatl-quote"

const GREEN = "#2d6a1e"
const GREEN_DARK = "#1e4d14"
const ORANGE = "#f59e0b"
const ORANGE_HOVER = "#d97706"

export default function Home() {
  const [mobileMenu, setMobileMenu] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", mobile: "", email: "",
    address: "", service: "", details: "", smsConsent: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      setSubmitted(true)
    } catch {
      setSubmitted(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const scrollTo = (id: string) => {
    setMobileMenu(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <main className="min-h-screen bg-white text-[#1a1a1a]">
      {/* ===== NAV ===== */}
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ backgroundColor: GREEN }}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <button onClick={() => scrollTo("hero")} className="text-xl font-bold text-white">
            Gutters <span style={{ color: ORANGE }}>ATL</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {[
              ["Home", "hero"], ["About", "about"], ["Services", "services"],
              ["Gutter Guards", "guards"], ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="text-sm font-medium text-white/80 hover:text-white transition-colors">
                {label}
              </button>
            ))}
            <a href="tel:6787374550" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm text-white transition-colors" style={{ backgroundColor: ORANGE }}>
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="md:hidden px-6 py-4 space-y-3 border-t border-white/20" style={{ backgroundColor: GREEN_DARK }}>
            {[
              ["Home", "hero"], ["About", "about"], ["Services", "services"],
              ["Gutter Guards", "guards"], ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className="block w-full text-left py-2 text-white/80 hover:text-white">
                {label}
              </button>
            ))}
            <a href="tel:6787374550" className="block w-full text-center py-2.5 text-white rounded-lg font-medium mt-2" style={{ backgroundColor: ORANGE }}>
              Call (678) 737-4550
            </a>
          </div>
        )}
      </nav>

      {/* ===== NEW OFFER BANNER ===== */}
      <div className="pt-16" style={{ backgroundColor: GREEN_DARK }}>
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col sm:flex-row items-center justify-center gap-2 text-center text-white">
          <span className="text-xs font-bold px-2 py-0.5 rounded" style={{ backgroundColor: ORANGE, color: "white" }}>NEW OFFER</span>
          <span className="text-sm">Never Clean Your Gutters Again. Stainless Steel Micro-Mesh Guards are now available!</span>
          <button onClick={() => scrollTo("guards")} className="text-sm font-bold underline underline-offset-2 hover:no-underline" style={{ color: ORANGE }}>
            Get A Guard Quote
          </button>
        </div>
      </div>

      {/* ===== HERO (full-width bg image with overlay) ===== */}
      <section id="hero" className="relative min-h-[600px] flex items-center justify-center">
        <Image
          src="/hero.png"
          alt="Beautiful Atlanta home"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto py-20">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Professional Gutter Services
            <br />
            <span style={{ color: ORANGE }}>in Atlanta</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Keep your home protected with our expert gutter cleaning, maintenance, power washing,
            and holiday decoration services. Veteran owned and trusted by Atlanta homeowners for over 10 years.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:6787374550" className="inline-flex items-center gap-2 px-6 py-3 text-white rounded-lg font-medium transition-colors" style={{ backgroundColor: GREEN }}>
              <Phone className="w-5 h-5" /> Call Us Now: (678) 737-4550
            </a>
            <button onClick={() => scrollTo("contact")} className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white rounded-lg font-medium text-white hover:bg-white/10 transition-colors">
              Get Free Quote <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Gutters ATL?</h2>
            <p className="text-[#4a4a4a] mb-8 leading-relaxed">
              For over a decade, Gutters ATL has been Atlanta&apos;s trusted partner for comprehensive home exterior services.
              We understand that your home is your biggest investment, and we&apos;re committed to protecting it with professional, reliable service.
            </p>
            <div className="space-y-6">
              {[
                { icon: Shield, title: "Licensed & Insured", desc: "Fully licensed and insured for your peace of mind" },
                { icon: Award, title: "Experienced Team", desc: "Over 10 years of experience serving Atlanta" },
                { icon: CheckCircle, title: "Reliable Service", desc: "On-time service with upfront pricing" },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${GREEN}15` }}>
                    <Icon className="w-6 h-6" style={{ color: GREEN }} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{title}</h3>
                    <p className="text-[#4a4a4a] text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <Image
              src="/hero-holiday.png"
              alt="Beautiful Atlanta home with holiday lights and decorations"
              width={600}
              height={400}
              className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
            />
            <div className="absolute -bottom-4 -right-4 rounded-xl px-5 py-3 text-center text-white" style={{ backgroundColor: GREEN }}>
              <p className="text-2xl font-bold">10+</p>
              <p className="text-sm">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="py-20 px-6 bg-[#f5f5f4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Our Professional Services</h2>
          <p className="text-center text-[#4a4a4a] max-w-2xl mx-auto mb-12">
            From gutter cleaning to power washing, we provide comprehensive exterior home services to keep your property looking its best.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Gutter Guards - Premium */}
            <div className="bg-white rounded-xl p-8 relative" style={{ border: `2px solid ${GREEN}` }}>
              <span className="absolute -top-3 left-6 text-white text-xs font-bold px-3 py-1 rounded-full" style={{ backgroundColor: GREEN }}>PREMIUM</span>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${GREEN}15` }}>
                <Shield className="w-6 h-6" style={{ color: GREEN }} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Gutter Guards</h3>
              <p className="text-[#4a4a4a] mb-4">
                Permanent solution to stop clogs forever. Our stainless steel micro-mesh guards keep out leaves,
                pine needles, and debris while allowing water to flow freely.
              </p>
              <ul className="space-y-2 mb-6">
                {["Stainless steel micro-mesh", "100% clog-free guarantee", "Fits existing gutters", "Lifetime warranty"].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 shrink-0" style={{ color: GREEN }} /> {item}
                  </li>
                ))}
              </ul>
              <button onClick={() => scrollTo("contact")} className="inline-flex items-center gap-1 font-medium hover:underline" style={{ color: ORANGE }}>
                Get a Quote <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Gutter Cleaning */}
            <div className="bg-white border border-[#e7e5e4] rounded-xl p-8">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${GREEN}15` }}>
                <Droplets className="w-6 h-6" style={{ color: GREEN }} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Gutter Cleaning</h3>
              <p className="text-[#4a4a4a] mb-4">
                Professional gutter cleaning and maintenance to prevent water damage and extend the life of your gutters.
                We remove all debris and inspect for potential issues.
              </p>
              <ul className="space-y-2">
                {["Complete debris removal", "Downspout cleaning", "Gutter inspection", "Minor repairs included"].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 shrink-0" style={{ color: GREEN }} /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Power Washing */}
            <div className="bg-white border border-[#e7e5e4] rounded-xl p-8">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${GREEN}15` }}>
                <Sparkles className="w-6 h-6" style={{ color: GREEN }} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Power Washing</h3>
              <p className="text-[#4a4a4a] mb-4">
                High-quality pressure washing services for your home&apos;s exterior, driveways, decks, and more.
                Restore your property&apos;s curb appeal with our professional equipment.
              </p>
              <ul className="space-y-2">
                {["House exterior washing", "Driveway cleaning", "Deck & patio cleaning", "Sidewalk restoration"].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 shrink-0" style={{ color: GREEN }} /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Holiday Lights */}
            <div className="bg-white rounded-xl p-8 relative" style={{ border: `2px solid ${ORANGE}40` }}>
              <span className="absolute -top-3 left-6 text-xs font-bold px-3 py-1 rounded-full" style={{ backgroundColor: `${ORANGE}20`, color: ORANGE }}>SEASONAL</span>
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: `${ORANGE}15` }}>
                <Sun className="w-6 h-6" style={{ color: ORANGE }} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Holiday Lights & D&eacute;cor</h3>
              <p className="text-[#4a4a4a] mb-4">
                Professional holiday lights design and installation for your home. We handle everything from custom
                design to takedown and storage after the season.
              </p>
              <ul className="space-y-2 mb-6">
                {["Custom design consultation", "Commercial-grade LEDs", "Timer installation included", "Takedown & storage included"].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 shrink-0" style={{ color: ORANGE }} /> {item}
                  </li>
                ))}
              </ul>
              <button onClick={() => scrollTo("contact")} className="inline-flex items-center gap-1 font-medium hover:underline" style={{ color: ORANGE }}>
                Get a Quote <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== GUTTER GUARDS FEATURE ===== */}
      <section id="guards" className="py-20 px-6 text-white" style={{ backgroundColor: GREEN_DARK }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-bold text-sm mb-2 uppercase tracking-wider" style={{ color: ORANGE }}>Premium Protection</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">End Gutter Cleaning for Good</h2>
            <p className="text-lg text-white/80 mb-8">
              Stainless Steel Micro-Mesh Guards. 25-Year Material Warranty. Veteran-Installed.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                { icon: TreePine, text: "Keeps out pine needles & grit" },
                { icon: Shield, text: "Stainless Steel Micro-Mesh Protection" },
                { icon: CheckCircle, text: "Fits existing gutters" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${ORANGE}30` }}>
                    <Icon className="w-5 h-5" style={{ color: ORANGE }} />
                  </div>
                  <span className="text-lg">{text}</span>
                </li>
              ))}
            </ul>
            <button onClick={() => scrollTo("contact")} className="inline-flex items-center gap-2 px-8 py-4 text-white rounded-lg font-bold text-lg transition-colors" style={{ backgroundColor: ORANGE }}>
              Get A Free Gutter Guard Quote
            </button>
          </div>
          <div className="relative">
            <Image
              src="/hero-main.png"
              alt="Gutter guard with micro-mesh protection keeping leaves out"
              width={600}
              height={400}
              className="rounded-2xl w-full h-[400px] object-cover"
            />
            <div className="absolute -bottom-4 -right-4 rounded-xl px-6 py-4 text-center text-white" style={{ backgroundColor: ORANGE }}>
              <p className="text-3xl font-bold">25-Year</p>
              <p className="text-sm">Warranty</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">What Our Customers Say</h2>
          <p className="text-center text-[#4a4a4a] mb-12">Don&apos;t just take our word for it &mdash; hear from satisfied Atlanta homeowners</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Gutters ATL did an amazing job cleaning our gutters and power washing our driveway. Professional, on-time, and great value!",
                name: "Sarah M.", location: "Buckhead, Atlanta"
              },
              {
                quote: "I've used Gutters ATL for three years now. They're reliable, affordable, and always do excellent work. Highly recommend!",
                name: "Mike R.", location: "Midtown, Atlanta"
              },
              {
                quote: "Fast, efficient, and professional. They cleaned up everything and left our property looking better than ever!",
                name: "Jennifer L.", location: "Virginia Highland, Atlanta"
              },
            ].map(({ quote, name, location }) => (
              <div key={name} className="bg-[#f5f5f4] rounded-xl p-8">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5" style={{ fill: ORANGE, color: ORANGE }} />)}
                </div>
                <p className="text-[#4a4a4a] mb-6 italic leading-relaxed">&ldquo;{quote}&rdquo;</p>
                <div>
                  <p className="font-bold">{name}</p>
                  <p className="text-sm text-[#4a4a4a]">{location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT / QUOTE FORM ===== */}
      <section id="contact" className="py-20 px-6 bg-[#f5f5f4]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Get Your Free Quote: Gutter Guards, Cleaning, or Lighting
          </h2>
          <p className="text-center text-[#4a4a4a] max-w-2xl mx-auto mb-12">
            Stop climbing the ladder. Get a fast, remote quote for our Stainless Steel Micro-Mesh Guards,
            expert cleaning, or holiday lighting. No home visit required &mdash; just enter your details below to see your options.
          </p>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Sidebar */}
            <div className="space-y-8">
              <div>
                <h3 className="font-bold text-lg mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <a href="tel:6787374550" className="flex items-center gap-3 text-[#4a4a4a] hover:text-[#1a1a1a]">
                    <Phone className="w-5 h-5" style={{ color: GREEN }} /> (678) 737-4550
                  </a>
                  <a href="mailto:hello@guttersatl.com" className="flex items-center gap-3 text-[#4a4a4a] hover:text-[#1a1a1a]">
                    <Mail className="w-5 h-5" style={{ color: GREEN }} /> hello@guttersatl.com
                  </a>
                  <div className="flex items-center gap-3 text-[#4a4a4a]">
                    <MapPin className="w-5 h-5" style={{ color: GREEN }} /> Atlanta, GA and surrounding areas
                  </div>
                  <div className="flex items-center gap-3 text-[#4a4a4a]">
                    <Clock className="w-5 h-5" style={{ color: GREEN }} />
                    <div>
                      <p>Mon-Fri: 8:00 AM - 6:00 PM</p>
                      <p>Sat: 9:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5" style={{ color: ORANGE }} />
                  <h4 className="font-bold">Emergency Services</h4>
                </div>
                <p className="text-sm text-[#4a4a4a] mb-3">
                  Storm damage? Clogged gutters causing water overflow? We offer emergency services for urgent situations.
                </p>
                <a href="tel:6787374550" className="inline-flex items-center gap-2 font-medium text-sm hover:underline" style={{ color: ORANGE }}>
                  <Phone className="w-4 h-4" /> Emergency Call
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-2">
              {submitted ? (
                <div className="bg-white rounded-xl p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Quote Request Received!</h3>
                  <p className="text-[#4a4a4a]">We&apos;ll get back to you within 24 hours. For urgent needs, call (678) 737-4550.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 shadow-sm">
                  <h3 className="text-xl font-bold mb-6">Request a Free Quote</h3>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">First Name *</label>
                      <input
                        type="text" required placeholder="John"
                        value={formData.firstName}
                        onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Last Name *</label>
                      <input
                        type="text" required placeholder="Smith"
                        value={formData.lastName}
                        onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Mobile Number * <span className="text-[#4a4a4a] text-xs">(for scheduling text updates)</span></label>
                      <input
                        type="tel" required placeholder="(678) 737-4550"
                        value={formData.mobile}
                        onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email *</label>
                      <input
                        type="email" required placeholder="john@example.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Property Address *</label>
                    <input
                      type="text" required placeholder="123 Main St, Atlanta, GA 30303"
                      value={formData.address}
                      onChange={e => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Services Needed</label>
                    <select
                      value={formData.service}
                      onChange={e => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                    >
                      <option value="">Select a service</option>
                      <option value="Gutter Guards">Gutter Guards</option>
                      <option value="Gutter Cleaning">Gutter Cleaning</option>
                      <option value="Power Washing">Power Washing</option>
                      <option value="Holiday Lights">Holiday Lights & Decor</option>
                      <option value="Emergency Service">Emergency Service</option>
                    </select>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Additional Details</label>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your project, timing, or anything special (2-story home, HOA rules, roofline only, etc.)"
                      value={formData.details}
                      onChange={e => setFormData({ ...formData, details: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-[#e7e5e4] focus:outline-none focus:ring-2 bg-white resize-none" style={{ "--tw-ring-color": GREEN } as React.CSSProperties}
                    />
                  </div>
                  <label className="flex items-start gap-2 mb-6 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.smsConsent}
                      onChange={e => setFormData({ ...formData, smsConsent: e.target.checked })}
                      className="mt-1"
                      style={{ accentColor: GREEN }}
                    />
                    <span className="text-sm text-[#4a4a4a]">
                      I agree to receive texts from Gutters ATL about scheduling and understand I can unsubscribe at any time.
                    </span>
                  </label>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 text-white rounded-lg font-bold text-lg transition-colors disabled:opacity-50"
                    style={{ backgroundColor: GREEN }}
                  >
                    <Send className="w-5 h-5" />
                    {isSubmitting ? "Sending..." : "Get My Fast Quote"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="text-white py-16 px-6" style={{ backgroundColor: GREEN_DARK }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-4">Gutters <span style={{ color: ORANGE }}>ATL</span></h3>
            <p className="text-white/60 leading-relaxed">
              Your trusted partner for professional gutter cleaning and power washing services in Atlanta.
              Protecting your home, one service at a time.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-white/60">
              <li>Gutter Cleaning</li>
              <li>Gutter Guards</li>
              <li>Power Washing</li>
              <li>Holiday Lights & D&eacute;cor</li>
              <li>Emergency Services</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-white/60">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4" style={{ color: ORANGE }} /> (678) 737-4550</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4" style={{ color: ORANGE }} /> hello@guttersatl.com</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4" style={{ color: ORANGE }} /> Atlanta, GA</li>
              <li className="flex items-center gap-2"><Shield className="w-4 h-4" style={{ color: ORANGE }} /> Licensed & Insured</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">&copy; 2026 Gutters ATL. All rights reserved.</p>
          <a href="https://frontdesklife.com" target="_blank" rel="noopener noreferrer" className="text-white/40 text-sm transition-colors" style={{ ["--hover-color" as string]: ORANGE }}>
            Powered by <span className="font-medium text-white/60 hover:text-white">FrontDeskLife</span>
          </a>
        </div>
      </footer>
    </main>
  )
}
