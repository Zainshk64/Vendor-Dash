"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Store, Sparkles } from "lucide-react";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress from 0 to 100
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 28);

    // Hide loader after animation completes
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearInterval(progressInterval);
    };
  }, []);

  // Floating particles configuration
  const particles = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: Math.cos((i / 8) * Math.PI * 2) * 120,
    y: Math.sin((i / 8) * Math.PI * 2) * 120,
    delay: i * 0.1,
    size: Math.random() * 4 + 2,
  }));

  // Orbiting icons
  const orbitIcons = [
    { icon: Store, delay: 0, angle: 0 },
    { icon: Sparkles, delay: 0.3, angle: 120 },
    { icon: ShoppingBag, delay: 0.6, angle: 240 },
  ];

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: "blur(12px)",
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background overflow-hidden"
        >
          {/* Animated Background Gradient Orbs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Top Left Orb */}
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.4, 0.2],
                x: [0, 30, 0],
                y: [0, 20, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-32 -left-32 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br from-blue-600/30 to-purple-600/20 blur-3xl"
            />

            {/* Bottom Right Orb */}
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.4, 0.2],
                x: [0, -30, 0],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.5,
              }}
              className="absolute -bottom-32 -right-32 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br from-purple-600/30 to-blue-600/20 blur-3xl"
            />

            {/* Center Glow */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-[500px] sm:h-[500px] rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl"
            />
          </div>

          {/* Floating Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 0.8, 0],
                  scale: [0, 1, 0],
                  x: [0, particle.x, particle.x * 1.5],
                  y: [0, particle.y, particle.y * 1.5],
                }}
                transition={{
                  duration: 2.5,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                style={{
                  width: particle.size,
                  height: particle.size,
                  left: "50%",
                  top: "50%",
                }}
                className="absolute rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
              />
            ))}
          </div>

          {/* Main Content Container */}
          <div className="relative flex flex-col items-center gap-5 sm:gap-6 md:gap-8 px-4">
            {/* Logo with Orbit Animation */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 15,
                delay: 0.1,
              }}
              className="relative"
            >
              {/* Orbiting Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32"
                style={{ margin: "-1rem" }}
              >
                {orbitIcons.map(({ icon: Icon, delay, angle }, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + delay, duration: 0.3 }}
                    className="absolute w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-background border border-border shadow-lg flex items-center justify-center"
                    style={{
                      left: "50%",
                      top: "50%",
                      transform: `rotate(${angle}deg) translateX(48px) rotate(-${angle}deg) translate(-50%, -50%)`,
                    }}
                  >
                    <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                  </motion.div>
                ))}
              </motion.div>

              {/* Pulsing Glow Effect */}
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-2xl gradient-primary blur-xl"
              />

              {/* Main Logo Container */}
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(59, 130, 246, 0.3)",
                    "0 0 40px rgba(147, 51, 234, 0.4)",
                    "0 0 20px rgba(59, 130, 246, 0.3)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-2xl gradient-primary flex items-center justify-center shadow-2xl overflow-hidden"
              >
                {/* Shimmer Effect */}
                <motion.div
                  animate={{ x: ["-150%", "150%"] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatDelay: 0.5,
                  }}
                  className="absolute inset-0 w-full h-full"
                >
                  <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12" />
                </motion.div>

                {/* Icon with Bounce */}
                <motion.div
                  animate={{
                    y: [0, -5, 0],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ShoppingBag className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-white drop-shadow-lg" />
                </motion.div>
              </motion.div>

              {/* Sparkle Effects */}
              <motion.div
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.3,
                }}
                className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4"
              >
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 drop-shadow-lg" />
              </motion.div>

              <motion.div
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 1,
                }}
                className="absolute -bottom-2 -left-2 sm:-bottom-3 sm:-left-3"
              >
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 drop-shadow-lg" />
              </motion.div>
            </motion.div>

            {/* Brand Name & Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
              className="text-center space-y-2"
            >
              {/* Main Title */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="text-gradient"
                >
                  Market
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 0.4 }}
                  className="text-foreground"
                >
                  Place
                </motion.span>
              </h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.4 }}
                className="text-muted-foreground text-xs sm:text-sm md:text-base font-medium"
              >
                Multi-Vendor Marketplace Platform
              </motion.p>
            </motion.div>

            {/* Progress Bar Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="w-52 sm:w-64 md:w-72 lg:w-80 space-y-3"
            >
              {/* Progress Bar */}
              <div className="relative w-full h-2 sm:h-2.5 bg-secondary rounded-full overflow-hidden shadow-inner">
                {/* Progress Fill */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full gradient-primary rounded-full relative"
                >
                  {/* Shimmer on Progress */}
                  <motion.div
                    animate={{ x: ["-100%", "300%"] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent"
                  />
                </motion.div>

                {/* Glowing Tip */}
                <motion.div
                  style={{ left: `${progress}%` }}
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-white shadow-lg shadow-blue-500/50"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                  }}
                />
              </div>

              {/* Progress Info */}
              <div className="flex justify-between items-center text-xs sm:text-sm">
                <motion.span
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-muted-foreground font-medium"
                >
                  Loading experience...
                </motion.span>
                <span className="text-foreground font-bold tabular-nums">
                  {progress}%
                </span>
              </div>
            </motion.div>

            {/* Animated Loading Dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-1.5 sm:gap-2"
            >
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    y: [0, -8, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.1,
                    ease: "easeInOut",
                  }}
                  className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full gradient-primary shadow-md shadow-blue-500/30"
                />
              ))}
            </motion.div>
          </div>

          
        </motion.div>
      )}
    </AnimatePresence>
  );
}