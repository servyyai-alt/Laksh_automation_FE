import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import {
  Droplet,
  CheckCircle,
  Zap,
  Wrench,
  ShieldAlert,
  MapPin,
  Phone,
  Mail,
  Building2,
  Factory,
  School,
  Hotel,
  Activity,
  Sprout,
  Store,
  Star,
  Users,
  Award,
  Globe,
  Settings,
  HelpCircle,
  Heart,
  Facebook,
} from "lucide-react";
import api from "../services/api";
import BubbleEffect from "../components/BubbleEffect";
import WaveDivider from "../components/WaveDivider";
import ProductCard from "../components/ProductCard";
import EnquiryModal from "../components/EnquiryModal";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleProducts, setVisibleProducts] = useState(8);

  // Enquiry Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("");

  // Inline Enquiry Form States (Contact Section)
  const [contactForm, setContactForm] = useState({
    name: "",
    mobileNumber: "",
    city: "",
    productRequired: "",
    message: "",
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    setVisibleProducts(8);
  }, [activeCategory]);

  const openEnquiry = (productName) => {
    setSelectedProduct(productName);
    setIsModalOpen(true);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError("");
    setFormSuccess(false);

    // Simple validation
    if (
      !contactForm.name ||
      !contactForm.mobileNumber ||
      !contactForm.city ||
      !contactForm.productRequired
    ) {
      setFormError("Please fill out all required fields.");
      setFormLoading(false);
      return;
    }

    try {
      await api.post("/enquiries", contactForm);
      setFormSuccess(true);
      setContactForm({
        name: "",
        mobileNumber: "",
        city: "",
        productRequired: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      setFormError(
        err.response?.data?.message || "Submission failed. Please try again.",
      );
    } finally {
      setFormLoading(false);
    }
  };

  const categories = [
    "All",
    "Water Level Controllers",
    "Wireless Automation",
    "Motor Protection",
    "Smart IoT Controllers",
    "Customized Solutions",
  ];

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);
  const productsToShow = filteredProducts.slice(0, visibleProducts);
  const hasMoreProducts = visibleProducts < filteredProducts.length;

  // Framer Motion Animation Settings
  const fadeInUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const loadMoreProducts = () => {
    setVisibleProducts((currentVisibleProducts) =>
      Math.min(currentVisibleProducts + 8, filteredProducts.length),
    );
  };

  return (
    <>
      <Helmet>
        <title>
          India's Trusted Automatic Water Level Controller Manufacturer | Laksh
          Automations
        </title>
        <meta
          name="description"
          content="LAKSH AUTOMATIONS - Smart Water Management Solutions for Homes, Apartments, Industries & Agriculture in Coimbatore, Tamil Nadu. Automatic Motor ON/OFF, Dry Run Protection, & Overflow Prevention Systems."
        />
        <meta
          name="keywords"
          content="Automatic Water Level Controller, Water Pump Controller Manufacturer, Water Level Controller Coimbatore, Automatic Motor Controller, Wireless Water Level Controller, Tank Overflow Prevention System, Borewell Protection System, Motor Protection Controller, Industrial Water Automation, Agricultural Pump Controller, Smart Water Management System, Water Tank Controller"
        />
        <link rel="canonical" href="http://www.lakshautomations.com" />
        <meta
          property="og:title"
          content="India's Trusted Automatic Water Level Controller Manufacturer | Laksh Automations"
        />
        <meta
          property="og:description"
          content="Premium automatic water level controllers, wireless transmitters, sump automation, and motor protection panels. Made in India, based in Coimbatore."
        />
        <meta property="og:url" content="http://www.lakshautomations.com" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-blue-50 via-waterBg to-white overflow-hidden"
      >
        <BubbleEffect />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-xs uppercase tracking-widest shadow-sm"
              >
                <MapPin className="w-3.5 h-3.5" />
                Coimbatore, Tamil Nadu, India
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight"
              >
                India's Trusted <br />
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Automatic Water Level
                </span>{" "}
                <br />
                Controller Manufacturer
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-slate-600 text-lg md:text-xl leading-relaxed font-medium"
              >
                LAKSH AUTOMATIONS Smart Water Management Solutions for Homes,
                Apartments, Industries & Agriculture.
              </motion.p>

              {/* Highlights Checklist */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2"
              >
                {[
                  { text: "Automatic Motor ON/OFF", icon: Zap },
                  { text: "Water Overflow Prevention", icon: Droplet },
                  { text: "Dry Run Protection", icon: ShieldAlert },
                  { text: "Electricity Saving", icon: Award },
                  { text: "Motor Protection System", icon: Settings },
                  { text: "Easy Installation", icon: Wrench },
                  { text: "Made in India", icon: Heart },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeInUp}
                    className="flex items-center gap-2.5 text-sm text-slate-700 font-semibold"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                      <CheckCircle className="w-3.5 h-3.5 fill-emerald-100" />
                    </div>
                    {item.text}
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <button
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="btn-aqua-glow text-base font-bold shadow-lg"
                >
                  Contact Us
                </button>
                <button
                  onClick={() =>
                    document
                      .getElementById("products")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="btn-outline-glow text-base font-bold bg-white/20"
                >
                  View Products
                </button>
              </motion.div>
            </div>

            {/* Hero Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 flex justify-center relative"
            >
              {/* Glassmorphic water tank simulation card */}
              <div className="glass-panel w-full max-w-[380px] p-6 rounded-[32px] border border-white/50 shadow-2xl relative z-10 space-y-6">
                <div className="flex items-center justify-between border-b border-primary/10 pb-4">
                  <div className="flex items-center gap-2">
                    <Droplet className="text-primary w-5 h-5 fill-primary" />
                    <span className="font-extrabold text-sm text-slate-800 tracking-wide">
                      SYSTEM CONTROLLER
                    </span>
                  </div>
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                </div>

                {/* Animated graphic of tank fill levels */}
                <div className="h-44 w-full bg-slate-100/50 rounded-2xl border border-slate-200/50 relative overflow-hidden flex flex-col justify-end">
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/30 to-secondary/15 h-3/4 border-t-2 border-secondary transition-all duration-1000 animate-pulse"></div>
                  {/* Floating internal stats */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-700 font-bold text-center z-10">
                    <span className="text-3xl text-primary drop-shadow-sm font-extrabold">
                      75%
                    </span>
                    <span className="text-[10px] tracking-widest text-slate-500 uppercase">
                      Overhead Tank Full
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-center text-xs">
                  <div className="bg-white/40 p-3 rounded-xl border border-white/60">
                    <p className="text-slate-500 font-medium">Borewell Sump</p>
                    <p className="text-emerald-600 font-bold mt-0.5">
                      Sufficient
                    </p>
                  </div>
                  <div className="bg-white/40 p-3 rounded-xl border border-white/60">
                    <p className="text-slate-500 font-medium">Pump Status</p>
                    <p className="text-rose-500 font-bold mt-0.5 animate-pulse">
                      OFF
                    </p>
                  </div>
                </div>
              </div>

              {/* Glowing circles in background */}
              <div className="absolute w-72 h-72 bg-gradient-to-tr from-primary/10 to-secondary/20 rounded-full filter blur-3xl -top-10 -right-10 -z-0"></div>
              <div className="absolute w-60 h-60 bg-accent/20 rounded-full filter blur-3xl -bottom-10 -left-10 -z-0"></div>
            </motion.div>
          </div>
        </div>

        {/* Liquid Wave Transition to next section */}
        <WaveDivider
          type="bottom"
          fillColor="#FFFFFF"
          className="absolute bottom-0 left-0 w-full"
        />
      </section>

      {/* About Section */}
      <section id="about" className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Image/Visual Left */}
            <div className="lg:col-span-5 relative">
              <div className="bg-gradient-to-br from-primary to-secondary p-[1px] rounded-[32px] shadow-xl">
                <div className="bg-waterBg rounded-[31px] p-8 space-y-6">
                  <h3 className="text-2xl font-bold text-slate-900 border-b border-primary/15 pb-4">
                    Smart Water Management
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Laksh Automations designs systems that combine robust local
                    hardware manufacturing with cutting-edge sensors. Built and
                    tested in Coimbatore to withstand extreme voltage
                    fluctuations and heavy mineral water conditions.
                  </p>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-800">
                          IS Standards compliant
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Heavy-duty food-grade steel probes and float switches.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-800">
                          Support in Tamil Nadu
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Dedicated service network offering quick
                          installations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* background blob */}
              <div className="absolute w-48 h-48 bg-primary/5 rounded-full blur-2xl -bottom-8 -left-8 -z-10"></div>
            </div>

            {/* Content Right */}
            <div className="lg:col-span-7 space-y-6">
              <div className="w-12 h-1 bg-primary rounded-full"></div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Pioneering Smart Water Solutions in Coimbatore
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                At **LAKSH AUTOMATIONS**, we are dedicated to resolving water
                management struggles. Based in Coimbatore, Tamil Nadu, we
                specialize in high-efficiency, reliable automatic water level
                controllers that prevent pump dry running and water tank
                overflows.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                Our product designs eliminate manual supervision. By monitoring
                levels in sumps and overhead tanks, our controllers prevent
                motor burnouts, save precious clean water, reduce electricity
                bills, and lengthen motor lifespans. Whether for domestic homes,
                apartment societies, agriculture fields, or high-demanding
                factories, we provide tailored, robust water automation
                solutions.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <div>
                  <p className="text-3xl font-extrabold text-primary">100%</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                    Made in India
                  </p>
                </div>
                <div className="h-8 w-[1px] bg-slate-200"></div>
                <div>
                  <p className="text-3xl font-extrabold text-secondary">24/7</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                    Dry-Run Safe
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section
        id="products"
        className="relative py-20 bg-gradient-to-b from-white to-blue-50/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Our Professional Water Solutions
            </h2>
            <p className="text-slate-600 text-base font-medium">
              Explore our comprehensive catalog of 20 high-quality automatic
              water level controllers, wireless transmitters, indicators, and
              motor protection systems.
            </p>

            {/* Category Navigation Tabs */}
            <div className="flex flex-wrap justify-center gap-2 pt-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                    activeCategory === cat
                      ? "bg-primary text-white shadow-md"
                      : "bg-white border border-slate-200 text-slate-600 hover:border-primary/45 hover:text-primary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {productsToShow.map((prod) => (
                <motion.div
                  key={prod._id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <ProductCard product={prod} onEnquire={openEnquiry} />
                </motion.div>
              ))}

              {filteredProducts.length === 0 && (
                <div className="col-span-full text-center py-12 text-slate-500 font-semibold">
                  No products found in this category.
                </div>
              )}
            </div>
          )}
        </div>
        <div className="flex flex-col items-center justify-center mt-10 gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Showing {productsToShow.length} of {filteredProducts.length}
          </p>
          {hasMoreProducts && (
            <button
              className="bg-primary text-white px-4 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
              type="button"
              onClick={loadMoreProducts}
            >
              Load more
            </button>
          )}
        </div>
      </section>

      {/* Applications Section */}
      <section id="applications" className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Where Our Systems Excel
            </h2>
            <p className="text-slate-600 text-base font-medium">
              We design specialized automation solutions for residential homes,
              large community townships, factories, and agricultural lands.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                title: "Residential",
                icon: Droplet,
                desc: "Smart auto controllers for individual villas.",
              },
              {
                title: "Apartments",
                icon: Building2,
                desc: "Central multi-tank & pump management systems.",
              },
              {
                title: "Industries",
                icon: Factory,
                desc: "High EMI-safe automation panels for cooling towers.",
              },
              {
                title: "Schools",
                icon: School,
                desc: "Auto shutoff systems keeping students safe.",
              },
              {
                title: "Hotels",
                icon: Hotel,
                desc: "Uninterrupted pressure pump controllers.",
              },
              {
                title: "Hospitals",
                icon: Activity,
                desc: "Fail-safe high-priority water systems.",
              },
              {
                title: "Agriculture",
                icon: Sprout,
                desc: "Submersible motor panels and auto-start tools.",
              },
              {
                title: "Commercial Complexes",
                icon: Store,
                desc: "Energy-saving pump routing setups.",
              },
            ].map((app, idx) => (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl border border-slate-100 flex flex-col items-center text-center space-y-3 relative group"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary/10 to-secondary/15 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                  <app.icon className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-base text-slate-800">
                  {app.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {app.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="relative py-24 bg-gradient-to-tr from-primary/95 to-secondary/95 text-white overflow-hidden">
        <BubbleEffect />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { val: "50 Million+", label: "Liters of Water Saved" },
              { val: "10,000+", label: "Happy Customers" },
              { val: "8,500+", label: "Motors Protected" },
              { val: "5+ Years", label: "Manufacturing Quality" },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-2">
                <p className="text-4xl md:text-5xl font-black tracking-tight">
                  {stat.val}
                </p>
                <p className="text-xs md:text-sm font-bold uppercase tracking-wider text-white/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Why Partner With Laksh Automations?
            </h2>
            <p className="text-slate-600 text-base font-medium">
              We stand apart through our manufacturing standards, advanced
              engineering safety controls, and fast service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                title: "High Quality Manufacturing",
                desc: "Every panel is hand-tested under heavy load limits.",
              },
              {
                title: "Reliable Products",
                desc: "Fitted with copper relays and shockproof materials.",
              },
              {
                title: "Advanced Technology",
                desc: "Wireless RF & GSM VoLTE controllers with mobile apps.",
              },
              {
                title: "Expert Technical Support",
                desc: "Direct support from engineers who built the system.",
              },
              {
                title: "Fast Service",
                desc: "On-site installation and repairs across Coimbatore region.",
              },
              {
                title: "Customer Satisfaction",
                desc: "Thousands of verified 5-star ratings.",
              },
              {
                title: "Made in India",
                desc: "100% locally sourced materials and engineering.",
              },
              {
                title: "Affordable Pricing",
                desc: "Direct-from-factory pricing with no middleman markup.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="glass-card p-6 rounded-2xl border border-slate-100 space-y-2 hover:border-secondary/40 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-lg bg-secondary/15 flex items-center justify-center text-secondary mb-3">
                  <CheckCircle className="w-4.5 h-4.5" />
                </div>
                <h3 className="font-extrabold text-sm text-slate-800">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 bg-gradient-to-b from-white to-[#F4FBFF]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Client Feedback
            </h2>
            <p className="text-slate-600 text-base font-medium">
              Here is why homeowners and industrial operators trust Laksh
              Automations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              {
                title: "Excellent Product Quality",
                review:
                  "The L10SS controller is incredibly robust. It has been operating flawlessly for a year without any probe replacement.",
                client: "Ramesh R., Coimbatore",
              },
              {
                title: "Easy Installation",
                review:
                  "Clear diagrams and simple wiring. My local electrician hooked up the three-phase panel in less than 30 minutes.",
                client: "Senthil Kumar, Tiruppur",
              },
              {
                title: "Reliable Performance",
                review:
                  "The 1000m wireless level controller saved us thousands in cables between our farmland well and tank. Incredible signal strength!",
                client: "Karuppusamy, Erode",
              },
              {
                title: "Best Customer Support",
                review:
                  "Extremely polite. When our transmitter was struck by lightning, their engineers replaced the module within 24 hours.",
                client: "Meenakshi, Madurai",
              },
              {
                title: "Value for Money",
                review:
                  "Low electricity bills and zero overhead tank overflows. Pays for itself within the first 6 months.",
                client: "Dr. Anand, Coimbatore",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-white flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex gap-0.5 text-amber-500 mb-3.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <h4 className="font-extrabold text-sm text-slate-800 mb-2">
                    "{item.title}"
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    "{item.review}"
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-3">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {item.client}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Enquiry Form Section */}
      <section id="contact" className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Details Left */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <div className="w-12 h-1 bg-primary rounded-full"></div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                  Get in Touch
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  Have a question about our water controllers or need a
                  customized panel quote? Reach out to our technical team in
                  Coimbatore directly.
                </p>
              </div>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">
                      Factory & Office Address
                    </h4>
                    <p className="text-slate-500 mt-1">
                      Coimbatore, Tamil Nadu, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Call Support</h4>
                    <p className="text-slate-500 mt-1">
                      <a
                        href="tel:+918807500321"
                        className="hover:text-primary font-medium text-slate-800"
                      >
                        +91 88075 00321
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Facebook</h4>
                    <p className="text-slate-500 mt-1">
                      <a href="https://www.facebook.com/saravanan.lakshmanan.148946?rdid=hkbqq2VvjvN0rlUE&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F18x7mAD3qT%2F#" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                        Facebook Lakshautomations
                      </a>
                    </p>
                  </div>
                </div>
               
              </div>

              {/* Simple map illustration or link to review page */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2">
                  Google Review & Location
                </h4>
                <a
                  href="https://g.page/r/CbxD8A_VgFrbEBM/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline font-bold flex items-center gap-1"
                >
                  Visit Google Review Page
                  <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                </a>
              </div>
            </div>

            {/* Enquiry Form Right */}
            <div className="lg:col-span-7 bg-waterBg/60 border border-primary/5 rounded-[32px] p-6 md:p-10 shadow-sm relative overflow-hidden">
              <BubbleEffect />
              <div className="relative z-10 space-y-6">
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Request a Call Back
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill out this form and our engineers will get back to you
                    with suggestions.
                  </p>
                </div>

                {formSuccess ? (
                  <div className="p-8 text-center bg-white rounded-2xl border border-emerald-100 space-y-3">
                    <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                    <h4 className="text-lg font-bold text-slate-800">
                      Thank you!
                    </h4>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                      Your enquiry has been saved and our team in Coimbatore
                      will email/call you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    {formError && (
                      <div className="p-3 bg-rose-50 text-rose-600 rounded-xl text-xs font-semibold text-center border border-rose-100">
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <input
                          type="text"
                          placeholder="Your Name *"
                          value={contactForm.name}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              name: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>

                      {/* Mobile */}
                      <div>
                        <input
                          type="tel"
                          placeholder="Mobile Number *"
                          value={contactForm.mobileNumber}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              mobileNumber: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* City */}
                      <div>
                        <input
                          type="text"
                          placeholder="Your City *"
                          value={contactForm.city}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              city: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>

                      {/* Product Needed */}
                      <div>
                        <input
                          type="text"
                          placeholder="Product Required *"
                          value={contactForm.productRequired}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              productRequired: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <textarea
                        rows="3"
                        placeholder="Your Message (Specify your requirements)"
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            message: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formLoading}
                      className="btn-aqua-glow w-full flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                    >
                      {formLoading ? "Sending..." : "Send Enquiry"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popup Enquiry Modal */}
      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedProduct={selectedProduct}
      />
    </>
  );
};

export default Home;
