"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
  CheckCircle2,
  Droplets,
  FlaskConical,
  Microscope,
  Heart,
  Bone,
  Apple,
  Pill,
  Stethoscope,
  Home,
  CalendarCheck,
  BadgeIndianRupee,
  Menu,
  X,
  MessageCircle,
  ChevronUp,
  Sparkles,
  Activity,
  Syringe,
  TestTubes,
  Users,
  Shield,
  Award,
  Timer,
  Star,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

/* ──────────────── Fade-in on scroll wrapper ──────────────── */
function FadeInSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const directions = {
    up: { y: 50, x: 0 },
    down: { y: -50, x: 0 },
    left: { y: 0, x: 50 },
    right: { y: 0, x: -50 },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{
        opacity: 0,
        y: directions[direction].y,
        x: directions[direction].x,
      }}
      animate={
        isInView
          ? { opacity: 1, y: 0, x: 0 }
          : {
              opacity: 0,
              y: directions[direction].y,
              x: directions[direction].x,
            }
      }
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/* ──────────────── DATA ──────────────── */
const services = [
  {
    icon: Droplets,
    title: "Blood Tests",
    desc: "Complete range of blood tests including routine and specialized panels",
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    icon: FlaskConical,
    title: "Urine Tests",
    desc: "Comprehensive urinalysis and urine culture testing",
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    icon: TestTubes,
    title: "Stool Tests",
    desc: "Stool routine, microscopic and culture examination",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Microscope,
    title: "CBC, LFT, KFT",
    desc: "Complete blood count, liver & kidney function tests",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: Shield,
    title: "Thyroid Profile",
    desc: "T3, T4, TSH testing for thyroid disorder screening",
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  {
    icon: Heart,
    title: "Lipid Profile",
    desc: "Cholesterol, triglycerides, HDL & LDL assessment",
    color: "text-pink-500",
    bg: "bg-pink-50",
  },
  {
    icon: Apple,
    title: "Diabetic Profile",
    desc: "Blood sugar, HbA1c for diabetes monitoring",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    icon: Pill,
    title: "Vitamin Tests",
    desc: "Vitamin B12, D3 and other essential vitamin levels",
    color: "text-teal-500",
    bg: "bg-teal-50",
  },
  {
    icon: Activity,
    title: "Kidney & Liver Function",
    desc: "Detailed assessment of kidney and liver health parameters",
    color: "text-indigo-500",
    bg: "bg-indigo-50",
  },
];

const healthPackages = [
  {
    name: "General Health Checkup",
    icon: Stethoscope,
    tests: [
      "CBC",
      "LFT",
      "KFT",
      "Lipid Profile",
      "Blood Sugar",
      "Urine Test",
    ],
    price: "₹4,680",
    originalPrice: "₹6,200",
    badge: "Most Popular",
    featured: true,
  },
  {
    name: "Ortho Profile",
    icon: Bone,
    tests: [
      "Uric Acid",
      "RA Factor",
      "CRP",
      "ESR",
      "Calcium",
      "Vitamin D3",
    ],
    price: "₹2,240",
    originalPrice: "₹3,400",
    badge: "Save 34%",
    featured: false,
  },
  {
    name: "Diabetic Profile",
    icon: Syringe,
    tests: ["Sugar FBS/PP", "HbA1c", "KFT", "Urine"],
    price: "₹880",
    originalPrice: "₹1,500",
    badge: "Save 41%",
    featured: false,
  },
];

const highlights = [
  { icon: Award, text: "Experienced Professionals" },
  { icon: Shield, text: "Accurate Reports" },
  { icon: BadgeIndianRupee, text: "Affordable Pricing" },
  { icon: Users, text: "Patient-Friendly Service" },
];

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Home Collection", href: "#home-collection" },
  { label: "Doctor", href: "#doctor" },
  { label: "Contact", href: "#contact" },
];

/* ──────────────── MAIN PAGE ──────────────── */
export default function DiagnosticCenterPage() {
  const [scrolled, setScrolled] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowTopBtn(window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white pb-24 lg:pb-0">
      {/* ═══════════ NAVBAR ═══════════ */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-2 shrink-0">
              <Image
                src="/logo.png"
                alt="Sai Kripa Logo"
                width={48}
                height={48}
                className="object-contain"
              />
              <div className="hidden sm:block">
                <p className="text-sm font-bold text-[#0A4D8C] leading-tight">
                  Sai Kripa
                </p>
                <p className="text-[10px] text-gray-500 leading-tight">
                  Diagnostic Services
                </p>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    scrolled
                      ? "text-gray-700 hover:text-[#0A4D8C] hover:bg-blue-50"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="tel:9832119500" className="call-btn">
                <Phone className="call-icon" />
                Call Now
              </a>
              <a href="#packages">
                <Button
                  size="sm"
                  className="bg-[#0A4D8C] hover:bg-[#073A6A] text-white font-semibold gap-2"
                >
                  Book Appointment
                </Button>
              </a>
            </div>

            {/* Mobile Menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className={scrolled ? "text-gray-800" : "text-white"}
                >
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 p-0">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="bg-[#0A4D8C] p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Image
                      src="/logo.png"
                      alt="Sai Kripa Logo"
                      width={50}
                      height={50}
                      className="object-contain"
                    />
                    <div>
                      <h3 className="text-white font-semibold">Sai Kripa</h3>
                      <p className="text-sm text-gray-300">
                        Diagnostic Services
                      </p>
                    </div>
                  </div>
                  <p className="text-blue-200 text-xs">
                    Your Health, Our Priority
                  </p>
                </div>
                <div className="p-4 space-y-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-[#0A4D8C] transition-colors"
                    >
                      {link.label}
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </a>
                  ))}
                  <Separator className="my-3" />
                  <a href="tel:9832119500">
                    <Button className="w-full bg-[#F7941D] hover:bg-[#e8850f] text-white font-semibold gap-2 mt-2">
                      <Phone className="w-4 h-4" />
                      Call Now – 9832119500
                    </Button>
                  </a>
                  <a
                    href="#packages"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Button className="w-full bg-[#0A4D8C] hover:bg-[#073A6A] text-white font-semibold mt-2">
                      Book Appointment
                    </Button>
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* ═══════════ HERO ═══════════ */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-bg.png"
            alt="Diagnostic Laboratory"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A4D8C]/95 via-[#0A4D8C]/80 to-[#0A4D8C]/60" />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-[#F7941D]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-0">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-white/15 text-white border-white/20 hover:bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 mr-1.5" />
                Trusted Since Establishment
              </Badge>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Your Health,{" "}
              <span className="text-[#F7941D]">Our Priority</span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl text-blue-100 mb-10 max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Accurate Diagnostics &bull; Trusted Care &bull; Affordable
              Services
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a href="#packages">
                <Button
                  size="lg"
                  className="bg-[#F7941D] hover:bg-[#e8850f] text-white font-bold text-base px-8 py-6 rounded-xl shadow-lg shadow-orange-500/30 gap-2 w-full sm:w-auto"
                >
                  <CalendarCheck className="w-5 h-5" />
                  Book Appointment
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
              <div className="w-full sm:w-auto flex justify-center sm:justify-start">
                <a
                  href="tel:9832119500"
                  className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-white text-white rounded-lg font-semibold transition-all duration-300 hover:bg-white hover:text-blue-900 w-full max-w-[320px] sm:w-auto"
                >
                  <Phone className="w-4 h-4 text-white" />
                  Call Now
                </a>
              </div>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              className="flex flex-wrap gap-6 mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {[
                { num: "5000+", label: "Happy Patients" },
                { num: "50+", label: "Test Types" },
                { num: "7 Days", label: "Open All Week" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl sm:text-3xl font-bold text-white">
                    {stat.num}
                  </p>
                  <p className="text-sm text-blue-200">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 rounded-full bg-white/70" />
          </div>
        </motion.div>
      </section>

      {/* ═══════════ ABOUT ═══════════ */}
      <section id="about" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <FadeInSection direction="left">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/lab-environment.png"
                    alt="Our Laboratory"
                    className="w-full h-[400px] md:h-[500px] object-cover"
                  />
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-6 -right-4 sm:right-6 bg-white rounded-xl shadow-xl p-4 md:p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-lg">
                        NABL Standards
                      </p>
                      <p className="text-sm text-gray-500">Quality Assured</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeInSection>

            {/* Content */}
            <div>
              <FadeInSection>
                <Badge className="mb-4 bg-blue-50 text-[#0A4D8C] border-blue-100 hover:bg-blue-100">
                  About Us
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                  About{" "}
                  <span className="text-[#0A4D8C]">Sai Kripa</span>{" "}
                  Diagnostic Services
                </h2>
              </FadeInSection>

              <FadeInSection delay={0.1}>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  Sai Kripa Diagnostic Services is a trusted clinical laboratory
                  located in Temi Bazar, South Sikkim. We provide accurate and
                  affordable diagnostic testing with modern equipment and expert
                  care. Our mission is to deliver reliable health reports quickly
                  and efficiently.
                </p>
              </FadeInSection>

              <FadeInSection delay={0.2}>
                <div className="grid sm:grid-cols-2 gap-4">
                  {highlights.map((item) => (
                    <div
                      key={item.text}
                      className="flex items-center gap-3 p-3 rounded-xl bg-blue-50/60 border border-blue-100/50"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#0A4D8C] flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-medium text-gray-800 text-sm">
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </FadeInSection>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICES ═══════════ */}
      <section id="services" className="py-20 md:py-28 bg-gradient-to-b from-blue-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center max-w-2xl mx-auto mb-14">
            <Badge className="mb-4 bg-blue-50 text-[#0A4D8C] border-blue-100 hover:bg-blue-100">
              What We Offer
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-[#0A4D8C]">Services</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Comprehensive diagnostic services with state-of-the-art equipment
              and experienced professionals
            </p>
            <Badge className="mt-4 bg-orange-100 text-[#F7941D] border-orange-200 hover:bg-orange-200 px-4 py-1.5 text-sm font-bold">
              <BadgeIndianRupee className="w-3.5 h-3.5 mr-1" />
              Tests starting from ₹19
            </Badge>
          </FadeInSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {services.map((service, i) => (
              <FadeInSection key={service.title} delay={i * 0.05}>
                <Card className="group border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 h-full overflow-hidden">
                  <CardContent className="p-6">
                    <div
                      className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <service.icon
                        className={`w-7 h-7 ${service.color}`}
                      />
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </CardContent>
                </Card>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ HEALTH PACKAGES ═══════════ */}
      <section id="packages" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center max-w-2xl mx-auto mb-14">
            <Badge className="mb-4 bg-orange-50 text-[#F7941D] border-orange-100 hover:bg-orange-100">
              Special Offers
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Health <span className="text-[#0A4D8C]">Checkup Packages</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Save big with our comprehensive health checkup packages
            </p>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {healthPackages.map((pkg, i) => (
              <FadeInSection key={pkg.name} delay={i * 0.1}>
                <Card
                  className={`relative h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                    pkg.featured
                      ? "border-2 border-[#0A4D8C] shadow-xl scale-[1.02] md:scale-105"
                      : "border border-gray-100 shadow-sm hover:border-blue-100"
                  }`}
                >
                  {pkg.featured && (
                    <div className="absolute top-0 right-0">
                      <div className="bg-[#0A4D8C] text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl">
                        <Star className="w-3 h-3 inline mr-1" />
                        {pkg.badge}
                      </div>
                    </div>
                  )}
                  {!pkg.featured && (
                    <div className="absolute top-0 right-0">
                      <div className="bg-[#F7941D] text-white text-xs font-bold px-3 py-1 rounded-bl-xl">
                        {pkg.badge}
                      </div>
                    </div>
                  )}

                  <CardHeader className="pb-2 pt-6 px-6">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 ${
                        pkg.featured
                          ? "bg-[#0A4D8C]"
                          : "bg-blue-50"
                      }`}
                    >
                      <pkg.icon
                        className={`w-7 h-7 ${
                          pkg.featured ? "text-white" : "text-[#0A4D8C]"
                        }`}
                      />
                    </div>
                    <h3 className="font-bold text-gray-900 text-xl">
                      {pkg.name}
                    </h3>
                  </CardHeader>

                  <CardContent className="flex-1 px-6 pb-4">
                    <p className="text-sm text-gray-500 mb-4">Includes:</p>
                    <ul className="space-y-2.5">
                      {pkg.tests.map((test) => (
                        <li
                          key={test}
                          className="flex items-center gap-2 text-sm text-gray-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                          {test}
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="px-6 pb-6 pt-0">
                    <div className="w-full">
                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-3xl font-bold text-[#0A4D8C]">
                          {pkg.price}
                        </span>
                        <span className="text-sm text-gray-400 line-through">
                          {pkg.originalPrice}
                        </span>
                      </div>
                      <a href="tel:9832119500">
                        <Button
                          className={`w-full font-bold gap-2 py-6 rounded-xl text-base ${
                            pkg.featured
                              ? "bg-[#0A4D8C] hover:bg-[#073A6A] text-white"
                              : "bg-[#F7941D] hover:bg-[#e8850f] text-white"
                          }`}
                        >
                          <Phone className="w-4 h-4" />
                          Book Now
                        </Button>
                      </a>
                    </div>
                  </CardFooter>
                </Card>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ HOME COLLECTION ═══════════ */}
      <section id="home-collection" className="py-20 md:py-28 bg-gradient-to-br from-[#0A4D8C] to-[#073A6A] relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#F7941D]/10 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <FadeInSection>
                <Badge className="mb-4 bg-white/15 text-white border-white/20 hover:bg-white/20">
                  <Home className="w-3.5 h-3.5 mr-1" />
                  Convenience
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">
                  Free Home Collection{" "}
                  <span className="text-[#F7941D]">Available</span>
                </h2>
                <p className="text-blue-100 text-lg leading-relaxed mb-8">
                  Get your tests done from the comfort of your home. Our trained
                  phlebotomist will visit your doorstep and collect samples
                  safely and hygienically. No need to travel — we bring the lab
                  to you.
                </p>
              </FadeInSection>

              <FadeInSection delay={0.1}>
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  {[
                    {
                      icon: Timer,
                      title: "Quick Response",
                      desc: "Fast scheduling",
                    },
                    {
                      icon: Shield,
                      title: "Safe & Hygienic",
                      desc: "Sterile equipment",
                    },
                    {
                      icon: BadgeIndianRupee,
                      title: "No Extra Cost",
                      desc: "Completely free",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex-1 bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center"
                    >
                      <item.icon className="w-6 h-6 text-[#F7941D] mx-auto mb-2" />
                      <p className="text-white font-semibold text-sm">
                        {item.title}
                      </p>
                      <p className="text-blue-200 text-xs">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </FadeInSection>

              <FadeInSection delay={0.2}>
                <a href="tel:9832119500">
                  <Button
                    size="lg"
                    className="bg-[#F7941D] hover:bg-[#e8850f] text-white font-bold text-base px-8 py-6 rounded-xl shadow-lg shadow-orange-500/30 gap-2"
                  >
                    <Home className="w-5 h-5" />
                    Book Home Collection
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </FadeInSection>
            </div>

            <FadeInSection direction="right">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/home-collection.png"
                    alt="Home Sample Collection"
                    className="w-full h-[350px] md:h-[450px] object-cover"
                  />
                </div>
                <div className="absolute -top-4 -left-4 bg-[#F7941D] text-white rounded-xl p-3 shadow-lg">
                  <p className="font-bold text-lg">FREE</p>
                  <p className="text-xs text-orange-100">Home Visit</p>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ═══════════ DOCTOR AVAILABILITY ═══════════ */}
      <section id="doctor" className="py-20 md:py-28 bg-gradient-to-b from-white to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeInSection direction="left">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/doctor-consultation.png"
                    alt="Doctor Consultation"
                    className="w-full h-[400px] md:h-[500px] object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-4 sm:left-6 bg-white rounded-xl shadow-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#0A4D8C] flex items-center justify-center">
                      <Stethoscope className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">MD Medicine</p>
                      <p className="text-sm text-gray-500">Specialist</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeInSection>

            <div>
              <FadeInSection>
                <Badge className="mb-4 bg-blue-50 text-[#0A4D8C] border-blue-100 hover:bg-blue-100">
                  <Stethoscope className="w-3.5 h-3.5 mr-1" />
                  Expert Consultation
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                  Specialist Doctor{" "}
                  <span className="text-[#0A4D8C]">Available</span>
                </h2>
              </FadeInSection>

              <FadeInSection delay={0.1}>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  An experienced MD Medicine Specialist is available every
                  Sunday for consultation. Get expert medical advice and
                  personalized treatment plans at our center.
                </p>
              </FadeInSection>

              <FadeInSection delay={0.15}>
                <div className="bg-blue-50 rounded-xl p-5 mb-8 border border-blue-100">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#0A4D8C] flex items-center justify-center shrink-0 mt-0.5">
                      <CalendarCheck className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">
                        Every Sunday
                      </p>
                      <p className="text-sm text-gray-600">
                        Consultation by appointment
                      </p>
                    </div>
                  </div>
                </div>
              </FadeInSection>

              <FadeInSection delay={0.2}>
                <a href="tel:9832119500">
                  <Button
                    size="lg"
                    className="bg-[#0A4D8C] hover:bg-[#073A6A] text-white font-bold text-base px-8 py-6 rounded-xl shadow-lg gap-2"
                  >
                    <CalendarCheck className="w-5 h-5" />
                    Book Appointment
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </FadeInSection>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ WORKING HOURS ═══════════ */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="bg-gradient-to-r from-[#0A4D8C] to-[#0E5FA5] rounded-2xl p-8 md:p-12 shadow-xl">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    Working Hours
                  </h3>
                  <p className="text-blue-200 text-sm mb-1">
                    7:30 AM – 3:00 PM
                  </p>
                  <p className="text-[#F7941D] font-semibold text-sm">
                    Monday to Sunday
                  </p>
                </div>

                <div>
                  <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    Call Us
                  </h3>
                  <p className="text-blue-200 text-sm mb-1">9832119500</p>
                  <p className="text-blue-200 text-sm">7477782002</p>
                </div>

                <div>
                  <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    Location
                  </h3>
                  <p className="text-blue-200 text-sm mb-1">Temi Bazar</p>
                  <p className="text-blue-200 text-sm">South Sikkim, India</p>
                </div>

                <div>
                  <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-4">
                    <Home className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    Home Collection
                  </h3>
                  <p className="text-[#F7941D] font-semibold text-sm mb-1">
                    FREE Service
                  </p>
                  <p className="text-blue-200 text-sm">
                    Book your slot today
                  </p>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ═══════════ BLOOD TEST FEATURE ═══════════ */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-white to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeInSection>
              <div>
                <Badge className="mb-4 bg-red-50 text-red-600 border-red-100 hover:bg-red-100">
                  <Droplets className="w-3.5 h-3.5 mr-1" />
                  Our Expertise
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                  Accurate Blood Testing with{" "}
                  <span className="text-[#0A4D8C]">Modern Equipment</span>
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  Our state-of-the-art laboratory is equipped with the latest
                  automated analyzers ensuring precise and reliable results. Our
                  trained technicians follow strict quality protocols for every
                  sample.
                </p>
                <div className="space-y-4">
                  {[
                    "Fully automated blood analyzers",
                    "Trained & certified phlebotomists",
                    "Strict quality control protocols",
                    "Quick report turnaround time",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeInSection>

            <FadeInSection direction="right">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/blood-test.png"
                  alt="Blood Testing"
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ═══════════ CONTACT ═══════════ */}
      <section id="contact" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center max-w-2xl mx-auto mb-14">
            <Badge className="mb-4 bg-blue-50 text-[#0A4D8C] border-blue-100 hover:bg-blue-100">
              Get in Touch
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Contact <span className="text-[#0A4D8C]">Us</span>
            </h2>
            <p className="text-gray-600 text-lg">
              We&apos;re here to help you with all your diagnostic needs
            </p>
          </FadeInSection>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <FadeInSection direction="left">
              <div className="space-y-6">
                <Card className="border-gray-100 shadow-sm">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-[#0A4D8C]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Our Location
                      </h3>
                      <p className="text-gray-600">
                        Temi Bazar, South Sikkim, India
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-gray-100 shadow-sm">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-[#0A4D8C]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Phone</h3>
                      <a
                        href="tel:9832119500"
                        className="text-gray-600 hover:text-[#0A4D8C] transition-colors block"
                      >
                        9832119500
                      </a>
                      <a
                        href="tel:7477782002"
                        className="text-gray-600 hover:text-[#0A4D8C] transition-colors block"
                      >
                        7477782002
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-gray-100 shadow-sm">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-[#0A4D8C]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                      <a
                        href="mailto:saikripadiagnosticservices@gmail.com"
                        className="text-gray-600 hover:text-[#0A4D8C] transition-colors break-all"
                      >
                        saikripadiagnosticservices@gmail.com
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-gray-100 shadow-sm">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-[#0A4D8C]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Working Hours
                      </h3>
                      <p className="text-gray-600">
                        7:30 AM – 3:00 PM (Mon–Sun)
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a href="tel:9832119500" className="flex-1">
                    <Button className="w-full bg-[#0A4D8C] hover:bg-[#073A6A] text-white font-bold py-6 rounded-xl gap-2">
                      <Phone className="w-5 h-5" />
                      Call Now
                    </Button>
                  </a>
                  <a
                    href="https://wa.me/919832119500?text=Hello%20Sai%20Kripa%20Diagnostics%2C%20I%20would%20like%20to%20book%20a%20test."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button className="w-full bg-[#25D366] hover:bg-[#1ebe57] text-white font-bold py-6 rounded-xl gap-2">
                      <MessageCircle className="w-5 h-5" />
                      WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </FadeInSection>

            {/* Map */}
            <FadeInSection direction="right">
              <div className="rounded-2xl overflow-hidden shadow-lg h-full min-h-[400px] bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center">
                <MapPin className="w-16 h-16 text-[#0A4D8C] mb-4" />
                <h3 className="text-xl font-bold text-[#0A4D8C] mb-2">Sai Kripa Diagnostic Services</h3>
                <p className="text-gray-600 mb-6 text-center">Temi Bazar, South Sikkim</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sai+Kripa+Diagnostic+Services+Temi+Bazar+South+Sikkim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-btn"
                >
                  Open in Google Maps
                </a>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="bg-[#0A3359] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Image
                  src="/logo.png"
                  alt="Sai Kripa Logo"
                  width={48}
                  height={48}
                  className="object-contain"
                />
                <div>
                  <p className="font-bold text-sm">Sai Kripa</p>
                  <p className="text-blue-300 text-xs">
                    Diagnostic Services
                  </p>
                </div>
              </div>
              <p className="text-blue-200 text-sm leading-relaxed mb-4">
                Your Health, Our Responsibility. Trusted diagnostic services in
                Temi Bazar, South Sikkim.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://wa.me/919832119500"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#25D366] flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href="tel:9832119500"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#0A4D8C] flex items-center justify-center transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href="mailto:saikripadiagnosticservices@gmail.com"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#0A4D8C] flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-sm mb-4 text-white">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-blue-200 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-bold text-sm mb-4 text-white">Services</h3>
              <ul className="space-y-2.5">
                {[
                  "Blood Tests",
                  "Urine Tests",
                  "Thyroid Profile",
                  "Lipid Profile",
                  "Diabetic Profile",
                  "Health Packages",
                ].map((service) => (
                  <li key={service}>
                    <a
                      href="#services"
                      className="text-blue-200 hover:text-white text-sm transition-colors"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-sm mb-4 text-white">
                Contact Info
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-blue-200">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  Temi Bazar, South Sikkim, India
                </li>
                <li>
                  <a
                    href="tel:9832119500"
                    className="flex items-center gap-2 text-sm text-blue-200 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    9832119500
                  </a>
                </li>
                <li>
                  <a
                    href="tel:7477782002"
                    className="flex items-center gap-2 text-sm text-blue-200 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    7477782002
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:saikripadiagnosticservices@gmail.com"
                    className="flex items-start gap-2 text-sm text-blue-200 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="break-all">
                      saikripadiagnosticservices@gmail.com
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-blue20 md:bottom--300 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Sai Kripa Diagnostic Services &
              Clinical Laboratory. All rights reserved.
            </p>
            <p className="text-blue-300/70 text-xs italic">
              &quot;Your Health, Our Responsibility&quot;
            </p>
          </div>
        </div>
      </footer>

      {/* ═══════════ FLOATING BUTTONS ═══════════ */}
      <div className="fixed bottom-20 md:bottom-6 right-4 flex flex-col gap-3 z-50 lg:hidden">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919832119500?text=Hello%20Sai%20Kripa%20Diagnostics%2C%20I%20would%20like%20to%20book%20a%20test."
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] hover:bg-[#1ebe57] text-white rounded-full shadow-lg shadow-green-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110 pulse-ring"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
        </a>

        {/* Call Button (mobile) */}
        <a
          href="tel:9832119500"
          className="w-14 h-14 bg-[#0A4D8C] hover:bg-[#073A6A] text-white rounded-full shadow-lg shadow-blue-500/30 flex items-center justify-center transition-all duration-300 hover:scale-110"
          aria-label="Call Now"
        >
          <Phone className="w-7 h-7" />
        </a>
      </div>

      {/* Scroll to Top */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-24 right-6 z-50 w-12 h-12 bg-white border border-gray-200 text-[#0A4D8C] rounded-full shadow-lg flex items-center justify-center hover:bg-blue-50 transition-colors"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] lg:hidden safe-area-bottom">
        <div className="grid grid-cols-2 divide-x divide-gray-100">
          <a
            href="tel:9832119500"
            className="flex items-center justify-center gap-2 py-3.5 text-[#0A4D8C] font-semibold"
          >
            <Phone className="w-5 h-5" />
            <span className="text-sm">Call Now</span>
          </a>
          <a
            href="https://wa.me/919832119500?text=Hello%20Sai%20Kripa%20Diagnostics%2C%20I%20would%20like%20to%20book%20a%20test."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3.5 text-[#25D366] font-semibold"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm">WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
