"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  ShoppingBag,
  Users,
  Store,
  CreditCard,
  Truck,
  Wallet,
  BarChart3,
  Settings,
  Package,
  Tag,
  Shield,
  Rocket,
  Copy,
  Check,
  ChevronRight,
  Sparkles,
  Zap,
  Globe,
  Star,
  ArrowRight,
  Play,
  CheckCircle2,
  Clock,
  TrendingUp,
  Heart,
  Eye,
  ShoppingCart,
  MapPin,
  Layers,
  PieChart,
  Gift,
  MousePointerClick,
} from "lucide-react";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const scaleVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 rounded-full bg-gradient-to-br from-blue-500/10 to-cyan-500/10 blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden"
        >
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-center max-w-4xl mx-auto"
            >
              {/* Badge */}
              <motion.div variants={itemVariants} className="mb-6">
                <Badge
                  variant="secondary"
                  className="px-4 py-2 text-sm font-medium bg-primary/10 text-primary border-primary/20 backdrop-blur-sm"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Hackathon Ready
                </Badge>
              </motion.div>

              {/* Animated Icon */}
              <motion.div
                variants={scaleVariants}
                className="relative inline-flex mb-8"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 w-24 h-24 sm:w-28 sm:h-28 rounded-3xl gradient-primary blur-xl"
                />
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl gradient-primary flex items-center justify-center shadow-2xl">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <Rocket className="w-12 h-12 sm:w-14 sm:h-14 text-white" />
                  </motion.div>
                </div>
                
                {/* Floating particles */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      y: [-10, -30, -10],
                      opacity: [0, 1, 0],
                      scale: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.5,
                    }}
                    className="absolute -top-2 w-3 h-3 rounded-full gradient-primary"
                    style={{ left: `${30 + i * 20}%` }}
                  />
                ))}
              </motion.div>

              {/* Title */}
              <motion.h1
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight"
              >
                <span className="text-gradient">Demo</span>{" "}
                <span className="text-foreground">Hub</span>
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={itemVariants}
                className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
              >
                Quick access to all features, integrations, and demo accounts.
                Everything you need for the{" "}
                <span className="text-primary font-semibold">perfect presentation!</span>
              </motion.p>

              {/* Stats */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap justify-center gap-6 sm:gap-10"
              >
                {[
                  { label: "Features", value: "50+", icon: Layers },
                  { label: "Integrations", value: "10+", icon: Zap },
                  { label: "Demo Accounts", value: "3", icon: Users },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="flex items-center gap-3 px-4 py-2 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-left">
                      <div className="text-2xl font-bold text-foreground">
                        {stat.value}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Main Content */}
        <div className="container mx-auto px-4 pb-16 sm:pb-20 space-y-8 sm:space-y-12">
          {/* Demo Credentials */}
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden border-2 border-primary/30 shadow-xl shadow-primary/5">
              <CardHeader className="bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10 border-b">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl">
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <span className="text-gradient">Demo Credentials</span>
                      <p className="text-sm font-normal text-muted-foreground mt-1">
                        Click to copy and login instantly
                      </p>
                    </div>
                  </CardTitle>
                  <Badge variant="secondary" className="w-fit">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    All accounts active
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  <CredentialCard
                    role="Admin"
                    description="Full platform control"
                    email="admin@demo.com"
                    password="password123"
                    icon={Settings}
                    gradient="from-red-500 to-orange-500"
                    features={["Manage vendors", "Approve payouts", "View analytics"]}
                  />
                  <CredentialCard
                    role="Vendor"
                    description="Seller dashboard access"
                    email="vendor1@demo.com"
                    password="password123"
                    icon={Store}
                    gradient="from-blue-500 to-cyan-500"
                    features={["List products", "Manage orders", "Track earnings"]}
                  />
                  <CredentialCard
                    role="Customer"
                    description="Shopping experience"
                    email="customer1@demo.com"
                    password="password123"
                    icon={ShoppingBag}
                    gradient="from-green-500 to-emerald-500"
                    features={["Browse & shop", "Track orders", "Leave reviews"]}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.section>

          {/* Feature Sections Grid */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Explore <span className="text-gradient">All Features</span>
              </h2>
              <p className="text-muted-foreground">
                Click any feature to test it live
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Customer Features */}
              <FeatureSection
                title="Customer Features"
                icon={ShoppingBag}
                gradient="from-blue-500 to-blue-600"
                features={[
                  { name: "Browse Products", link: "/products", icon: Package },
                  { name: "View Categories", link: "/categories", icon: Layers },
                  { name: "Hot Deals", link: "/deals", icon: Tag, badge: "🔥 Hot" },
                  { name: "All Vendors", link: "/vendors", icon: Store },
                  { name: "Shopping Cart", link: "/cart", icon: ShoppingCart },
                  { name: "Wishlist", link: "/wishlist", icon: Heart },
                  { name: "Track Order", link: "/track-order", icon: MapPin },
                ]}
              />

              {/* Vendor Features */}
              <FeatureSection
                title="Vendor Dashboard"
                icon={Store}
                gradient="from-purple-500 to-purple-600"
                features={[
                  { name: "Dashboard Overview", link: "/vendor/dashboard", icon: PieChart },
                  { name: "Product Management", link: "/vendor/products", icon: Package },
                  { name: "Order Management", link: "/vendor/orders", icon: ShoppingBag },
                  { name: "Wallet & Payouts", link: "/vendor/wallet", icon: Wallet, highlight: true },
                  { name: "Sales Analytics", link: "/vendor/analytics", icon: BarChart3 },
                  { name: "Store Settings", link: "/vendor/store-settings", icon: Settings },
                ]}
              />

              {/* Admin Features */}
              <FeatureSection
                title="Admin Panel"
                icon={Settings}
                gradient="from-red-500 to-red-600"
                features={[
                  { name: "Platform Dashboard", link: "/admin/dashboard", icon: BarChart3 },
                  { name: "Vendor Management", link: "/admin/vendors", icon: Store },
                  { name: "Payout Approvals", link: "/admin/payouts", icon: CreditCard, highlight: true },
                  { name: "Order Management", link: "/admin/orders", icon: Package },
                  { name: "Customer Management", link: "/admin/customers", icon: Users },
                  { name: "Platform Analytics", link: "/admin/analytics", icon: TrendingUp },
                ]}
              />
            </div>
          </motion.section>

          {/* Integrations Grid */}
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Live <span className="text-gradient">Integrations</span>
              </h2>
              <p className="text-muted-foreground">
                Production-ready integrations in demo mode
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <IntegrationCard
                title="Payment Gateway"
                icon={CreditCard}
                status="Demo Mode"
                statusColor="green"
                features={[
                  { name: "STC Pay (Sandbox)", status: "active" },
                  { name: "Mada (Sandbox)", status: "active" },
                  { name: "Visa/Mastercard", status: "placeholder" },
                  { name: "Apple Pay", status: "coming" },
                  { name: "Tabby (BNPL)", status: "coming" },
                ]}
                testLink="/products"
                testLabel="Test Checkout"
              />

              <IntegrationCard
                title="Shipping Partners"
                icon={Truck}
                status="J&T Express"
                statusColor="blue"
                features={[
                  { name: "Auto-rate calculation", status: "active" },
                  { name: "Real-time tracking", status: "active" },
                  { name: "Shipment timeline", status: "active" },
                  { name: "Demo tracking", status: "active" },
                  { name: "DHL Integration", status: "coming" },
                ]}
                testLink="/track-order"
                testLabel="Track Order"
              />

              <IntegrationCard
                title="Marketing Tools"
                icon={TrendingUp}
                status="Configured"
                statusColor="purple"
                features={[
                  { name: "Coupon System", status: "active" },
                  { name: "Meta Pixel", status: "active" },
                  { name: "Google Analytics", status: "active" },
                  { name: "SEO Optimized", status: "active" },
                  { name: "Product Reviews", status: "active" },
                ]}
                testLink="/deals"
                testLabel="View Deals"
              />
            </div>
          </motion.section>

          {/* Demo Coupons */}
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden border-0 shadow-2xl">
              <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 p-6 sm:p-8">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
                    <div className="flex items-center gap-3">
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center"
                      >
                        <Gift className="w-6 h-6 text-white" />
                      </motion.div>
                      <div>
                        <span className="text-xl sm:text-2xl">Active Demo Coupons</span>
                        <p className="text-sm font-normal text-white/80 mt-1">
                          Copy and use at checkout
                        </p>
                      </div>
                    </div>
                    <Badge className="bg-white/20 text-white border-white/30 w-fit">
                      <Zap className="w-3 h-3 mr-1" />3 Active
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <CouponCard
                      code="WELCOME10"
                      discount="10% OFF"
                      description="First order discount"
                      min="100 SAR minimum"
                    />
                    <CouponCard
                      code="SAVE50"
                      discount="50 SAR OFF"
                      description="Big order savings"
                      min="500 SAR minimum"
                    />
                    <CouponCard
                      code="FASHION20"
                      discount="20% OFF"
                      description="Fashion category"
                      min="200 SAR minimum"
                    />
                  </div>
                </CardContent>
              </div>
            </Card>
          </motion.section>

          {/* Quick Demo Flow */}
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden border-2 border-green-500/30 shadow-xl shadow-green-500/5">
              <CardHeader className="bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-green-500/10 border-b">
                <CardTitle className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center"
                    >
                      <Play className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <span className="text-xl sm:text-2xl text-gradient">Quick Demo Flow</span>
                      <p className="text-sm font-normal text-muted-foreground mt-1">
                        Complete walkthrough in 5 minutes
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700 w-fit">
                    <Clock className="w-3 h-3 mr-1" />5 min
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-4">
                  {[
                    {
                      step: 1,
                      title: "Browse & Shop",
                      description: "Visit products, add items to cart, apply coupon",
                      code: "WELCOME10",
                      link: "/products",
                      linkText: "products",
                    },
                    {
                      step: 2,
                      title: "Checkout",
                      description: "Complete purchase with STC Pay demo, get order number",
                      link: "/cart",
                      linkText: "cart",
                    },
                    {
                      step: 3,
                      title: "Track Order",
                      description: "Enter order number and see real-time tracking",
                      link: "/track-order",
                      linkText: "tracking page",
                    },
                    {
                      step: 4,
                      title: "Vendor Dashboard",
                      description: "Login as vendor, view sales, request payout",
                      link: "/vendor/wallet",
                      linkText: "vendor wallet",
                    },
                    {
                      step: 5,
                      title: "Admin Panel",
                      description: "Login as admin, review and approve payout requests",
                      link: "/admin/payouts",
                      linkText: "admin payouts",
                    },
                  ].map((item, index) => (
                    <DemoStep key={item.step} {...item} isLast={index === 4} />
                  ))}
                </div>

                {/* Start Demo CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mt-8 text-center"
                >
                  <Link href="/products">
                    <Button
                      size="lg"
                      className="gradient-primary text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
                    >
                      <MousePointerClick className="w-5 h-5 mr-2" />
                      Start Demo Now
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </motion.div>
              </CardContent>
            </Card>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

// Credential Card Component
function CredentialCard({
  role,
  description,
  email,
  password,
  icon: Icon,
  gradient,
  features,
}: {
  role: string;
  description: string;
  email: string;
  password: string;
  icon: any;
  gradient: string;
  features: string[];
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPassword, setCopiedPassword] = useState(false);

  const copyToClipboard = async (text: string, type: "email" | "password") => {
    await navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPassword(true);
      setTimeout(() => setCopiedPassword(false), 2000);
    }
  };

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative overflow-hidden rounded-2xl"
    >
      {/* Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-90`} />
      
      {/* Shimmer Effect */}
      <motion.div
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
        className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
      />

      {/* Content */}
      <div className="relative p-5 sm:p-6 text-white">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Icon className="w-5 h-5" />
              <h3 className="font-bold text-xl">{role}</h3>
            </div>
            <p className="text-sm text-white/80">{description}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <Star className="w-5 h-5" />
          </div>
        </div>

        {/* Credentials */}
        <div className="space-y-2 mb-4">
          <button
            onClick={() => copyToClipboard(email, "email")}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-left"
          >
            <span className="font-mono text-sm truncate">{email}</span>
            {copiedEmail ? (
              <Check className="w-4 h-4 text-green-300 flex-shrink-0" />
            ) : (
              <Copy className="w-4 h-4 opacity-60 flex-shrink-0" />
            )}
          </button>
          <button
            onClick={() => copyToClipboard(password, "password")}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-left"
          >
            <span className="font-mono text-sm">{password}</span>
            {copiedPassword ? (
              <Check className="w-4 h-4 text-green-300 flex-shrink-0" />
            ) : (
              <Copy className="w-4 h-4 opacity-60 flex-shrink-0" />
            )}
          </button>
        </div>

        {/* Features */}
        <div className="space-y-1.5 mb-4">
          {features.map((feature, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-white/80">
              <CheckCircle2 className="w-3.5 h-3.5 text-green-300" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* Login Button */}
        <Link href="/login">
          <Button
            variant="secondary"
            className="w-full bg-white hover:bg-white/90 text-gray-900 font-semibold rounded-xl"
          >
            Login as {role}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

// Feature Section Component
function FeatureSection({
  title,
  icon: Icon,
  gradient,
  features,
}: {
  title: string;
  icon: any;
  gradient: string;
  features: Array<{
    name: string;
    link: string;
    icon: any;
    badge?: string;
    highlight?: boolean;
  }>;
}) {
  return (
    <motion.div variants={itemVariants}>
      <Card className="h-full overflow-hidden hover:shadow-xl transition-shadow duration-300 border-border/50">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}
            >
              <Icon className="w-6 h-6 text-white" />
            </div>
            <span className="text-lg sm:text-xl">{title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <ul className="space-y-1.5">
            {features.map((feature, i) => (
              <motion.li
                key={i}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  href={feature.link}
                  className={`flex items-center justify-between p-3 rounded-xl transition-all duration-200 group ${
                    feature.highlight
                      ? "bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 hover:border-yellow-500/40"
                      : "hover:bg-secondary"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <feature.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-sm font-medium">{feature.name}</span>
                    {feature.badge && (
                      <Badge variant="secondary" className="text-xs px-2 py-0">
                        {feature.badge}
                      </Badge>
                    )}
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </motion.li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Integration Card Component
function IntegrationCard({
  title,
  icon: Icon,
  status,
  statusColor,
  features,
  testLink,
  testLabel,
}: {
  title: string;
  icon: any;
  status: string;
  statusColor: string;
  features: Array<{ name: string; status: "active" | "placeholder" | "coming" }>;
  testLink: string;
  testLabel: string;
}) {
  const statusColors: Record<string, string> = {
    green: "bg-green-100 text-green-700 border-green-200",
    blue: "bg-blue-100 text-blue-700 border-blue-200",
    purple: "bg-purple-100 text-purple-700 border-purple-200",
  };

  const featureStatus = {
    active: { icon: CheckCircle2, color: "text-green-500" },
    placeholder: { icon: Clock, color: "text-yellow-500" },
    coming: { icon: Sparkles, color: "text-blue-500" },
  };

  return (
    <motion.div variants={itemVariants}>
      <Card className="h-full overflow-hidden border-2 border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="flex items-center gap-3 text-lg">
              <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                <Icon className="w-5 h-5 text-white" />
              </div>
              {title}
            </CardTitle>
            <Badge className={`${statusColors[statusColor]} text-xs`}>
              {status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-0 space-y-4">
          <ul className="space-y-2">
            {features.map((feature, i) => {
              const StatusIcon = featureStatus[feature.status].icon;
              return (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <StatusIcon
                    className={`w-4 h-4 ${featureStatus[feature.status].color}`}
                  />
                  <span className="text-muted-foreground">{feature.name}</span>
                </li>
              );
            })}
          </ul>
          <Link href={testLink}>
            <Button className="w-full rounded-xl" size="sm">
              {testLabel}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Coupon Card Component
function CouponCard({
  code,
  discount,
  description,
  min,
}: {
  code: string;
  discount: string;
  description: string;
  min: string;
}) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={copyCode}
      className="cursor-pointer bg-white/10 backdrop-blur-sm rounded-xl p-4 border-2 border-white/20 border-dashed hover:border-white/40 transition-all"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="font-mono text-xl sm:text-2xl font-bold">{code}</div>
        {copied ? (
          <Check className="w-5 h-5 text-green-300" />
        ) : (
          <Copy className="w-5 h-5 opacity-60" />
        )}
      </div>
      <div className="text-lg font-semibold text-white/95">{discount}</div>
      <div className="text-sm text-white/80 mt-1">{description}</div>
      <div className="text-xs text-white/60 mt-2">{min}</div>
    </motion.div>
  );
}

// Demo Step Component
function DemoStep({
  step,
  title,
  description,
  code,
  link,
  linkText,
  isLast,
}: {
  step: number;
  title: string;
  description: string;
  code?: string;
  link: string;
  linkText: string;
  isLast: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: step * 0.1 }}
      className="relative"
    >
      <div className="flex gap-4">
        {/* Step Number with Line */}
        <div className="flex flex-col items-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 text-white flex items-center justify-center font-bold shadow-lg"
          >
            {step}
          </motion.div>
          {!isLast && (
            <div className="w-0.5 h-full min-h-[40px] bg-gradient-to-b from-green-500 to-green-200 mt-2" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 pb-6">
          <h4 className="font-semibold text-lg mb-1">{title}</h4>
          <p className="text-muted-foreground text-sm mb-2">
            {description}
            {code && (
              <code className="ml-2 px-2 py-1 bg-primary/10 text-primary rounded text-xs font-mono">
                {code}
              </code>
            )}
          </p>
          <Link
            href={link}
            className="inline-flex items-center text-sm text-primary hover:underline underline-offset-4"
          >
            Go to {linkText}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}