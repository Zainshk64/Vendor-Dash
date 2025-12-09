"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import {
  ShoppingBag,
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  Truck,
  HelpCircle,
  Sparkles,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserMenu } from "@/components/layout/user-menu";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "🚀 Demo Hub", href: "/demo", isSpecial: true },
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Categories", href: "/categories" },
  { name: "Vendors", href: "/vendors" },
  { name: "Deals", href: "/deals", badge: "Hot" },
];

export function MainHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const { scrollY } = useScroll();

  // Handle scroll behavior
  useMotionValueEvent(scrollY, "change", (latest) => {
    // Add background blur on scroll
    setIsScrolled(latest > 10);

    // Hide/show header based on scroll direction
    if (latest > lastScrollY && latest > 100) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setLastScrollY(latest);
  });

  // Fetch cart count
  useEffect(() => {
    if (session?.user) {
      fetchCartCount();

      const handleCartUpdate = () => fetchCartCount();
      window.addEventListener("cartUpdated", handleCartUpdate);

      return () => {
        window.removeEventListener("cartUpdated", handleCartUpdate);
      };
    }
  }, [session]);

  const fetchCartCount = async () => {
    try {
      const response = await fetch("/api/cart/count");
      if (response.ok) {
        const data = await response.json();
        setCartCount(data.count || 0);
      }
    } catch (error) {
      console.error("Failed to fetch cart count:", error);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-background/80 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-border/50"
            : "bg-background border-b border-border"
        )}
      >
        {/* Top Announcement Bar */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="gradient-primary text-primary-foreground overflow-hidden"
        >
          <div className="container mx-auto px-4 py-2">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              {/* Left - Announcement */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Truck className="w-4 h-4" />
                </motion.div>
                <span className="hidden sm:inline">
                  Free shipping on orders over <strong>200 SAR</strong>
                </span>
                <span className="sm:hidden">Free shipping over 200 SAR</span>
              </motion.div>

              {/* Right - Links */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-3 sm:gap-6"
              >
                <Link
                  href="/track-order"
                  className="flex items-center gap-1 hover:underline underline-offset-4 transition-all"
                >
                  <TrendingUp className="w-3 h-3 hidden sm:inline" />
                  <span>Track Order</span>
                </Link>
                <Link
                  href="/help"
                  className="flex items-center gap-1 hover:underline underline-offset-4 transition-all"
                >
                  <HelpCircle className="w-3 h-3 hidden sm:inline" />
                  <span>Help</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Main Header */}
        <div className="container mx-auto px-4">
          <div className="flex h-16 sm:h-18 items-center justify-between gap-3 sm:gap-6">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-blue-500/25"
              >
                {/* Shimmer effect */}
                <motion.div
                  className="absolute inset-0 rounded-xl overflow-hidden"
                  initial={false}
                >
                  <motion.div
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                    }}
                    className="w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                </motion.div>
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-white relative z-10" />
              </motion.div>
              <div className="hidden sm:block">
                <motion.span
                  className="text-lg sm:text-xl font-bold tracking-tight"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="text-gradient">Market</span>
                  <span className="text-foreground">Place</span>
                </motion.span>
              </div>
            </Link>

            {/* Search Bar - Desktop */}
            <motion.form
              onSubmit={handleSearch}
              className="flex-1 max-w-xl hidden md:block"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                className="relative"
                animate={{
                  scale: searchFocused ? 1.02 : 1,
                }}
                transition={{ duration: 0.2 }}
              >
                {/* Search Glow Effect */}
                <AnimatePresence>
                  {searchFocused && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl blur-lg"
                    />
                  )}
                </AnimatePresence>

                <div className="relative">
                  <Search
                    className={cn(
                      "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200",
                      searchFocused ? "text-primary" : "text-muted-foreground"
                    )}
                  />
                  <Input
                    type="search"
                    placeholder="Search products, brands, categories..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                    className={cn(
                      "pl-11 pr-4 h-11 rounded-xl border-2 transition-all duration-200",
                      searchFocused
                        ? "border-primary/50 bg-background shadow-lg"
                        : "border-border bg-secondary/50 hover:bg-secondary"
                    )}
                  />
                  {/* Search Shortcut Hint */}
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-1">
                    <kbd className="px-2 py-0.5 text-xs bg-muted rounded border text-muted-foreground">
                      ⌘K
                    </kbd>
                  </div>
                </div>
              </motion.div>
            </motion.form>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-1 sm:gap-2"
            >
              {/* Wishlist */}
              <Link href="/wishlist">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative h-10 w-10 rounded-xl hover:bg-secondary"
                  >
                    <Heart className="h-5 w-5" />
                    <span className="sr-only">Wishlist</span>
                  </Button>
                </motion.div>
              </Link>

              {/* Cart */}
              <Link href="/cart">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative h-10 w-10 rounded-xl hover:bg-secondary"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <AnimatePresence mode="wait">
                      {cartCount > 0 && (
                        <motion.span
                          key={cartCount}
                          initial={{ scale: 0, y: 10 }}
                          animate={{ scale: 1, y: 0 }}
                          exit={{ scale: 0 }}
                          className="absolute -top-1 -right-1 w-5 h-5 rounded-full gradient-primary text-white text-xs font-bold flex items-center justify-center shadow-lg"
                        >
                          {cartCount > 9 ? "9+" : cartCount}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    <span className="sr-only">Cart</span>
                  </Button>
                </motion.div>
              </Link>

              {/* User Menu */}
              <div className="hidden sm:block">
                <UserMenu />
              </div>

              {/* Mobile Menu Toggle */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden h-10 w-10 rounded-xl"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={mobileMenuOpen ? "close" : "menu"}
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {mobileMenuOpen ? (
                        <X className="h-5 w-5" />
                      ) : (
                        <Menu className="h-5 w-5" />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Desktop Navigation */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="hidden md:flex items-center gap-1 border-t border-border/50 py-2"
          >
            {navigation.map((item, index) => (
              <Link key={item.name} href={item.href}>
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ y: -2 }}
                  className="relative"
                >
                  <span
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-2",
                      item.isSpecial
                        ? "gradient-primary text-white shadow-md hover:shadow-lg"
                        : pathname === item.href
                        ? "text-primary bg-primary/10"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    {item.name}
                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold bg-destructive text-destructive-foreground rounded-full animate-pulse">
                        {item.badge}
                      </span>
                    )}
                  </span>

                  {/* Active Indicator */}
                  {pathname === item.href && !item.isSpecial && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </motion.div>
              </Link>
            ))}
          </motion.nav>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-50 h-full w-[85%] max-w-sm bg-background shadow-2xl md:hidden overflow-hidden"
            >
              <div className="flex flex-col h-full">
                {/* Mobile Menu Header */}
                <div className="flex items-center justify-between p-4 border-b">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-gradient">MarketPlace</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-lg hover:bg-secondary"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                {/* Mobile Search */}
                <div className="p-4 border-b">
                  <form onSubmit={handleSearch}>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 h-11 rounded-xl bg-secondary border-0"
                      />
                    </div>
                  </form>
                </div>

                {/* Mobile Navigation Links */}
                <nav className="flex-1 overflow-y-auto p-4 space-y-2">
                  {navigation.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all",
                          item.isSpecial
                            ? "gradient-primary text-white shadow-lg"
                            : pathname === item.href
                            ? "bg-primary/10 text-primary"
                            : "hover:bg-secondary text-foreground"
                        )}
                      >
                        <span className="flex items-center gap-2">
                          {item.name}
                          {item.badge && (
                            <span className="px-2 py-0.5 text-[10px] font-bold bg-destructive text-destructive-foreground rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </span>
                        <ChevronRight className="w-4 h-4 opacity-50" />
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                {/* Mobile Menu Footer */}
                <div className="p-4 border-t space-y-3">
                  {/* User Menu for Mobile */}
                  <div className="sm:hidden">
                    <UserMenu />
                  </div>

                  {/* Quick Links */}
                  <div className="flex gap-2">
                    <Link href="/track-order" className="flex-1">
                      <Button
                        variant="outline"
                        className="w-full rounded-xl h-11 text-sm"
                      >
                        <Truck className="w-4 h-4 mr-2" />
                        Track Order
                      </Button>
                    </Link>
                    <Link href="/help" className="flex-1">
                      <Button
                        variant="outline"
                        className="w-full rounded-xl h-11 text-sm"
                      >
                        <HelpCircle className="w-4 h-4 mr-2" />
                        Help
                      </Button>
                    </Link>
                  </div>

                  {/* App Promo */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-primary/20"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Get 20% Off!</p>
                        <p className="text-xs text-muted-foreground">
                          On your first app order
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}