import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

const OpeningScreen = ({ onFinish }) => {
  const [stage, setStage] = useState("initial");
  const [typedText, setTypedText] = useState("");
  const fullTitle = "YatraVerse";

  const logoControls = useAnimation();
  const titleControls = useAnimation();
  const subtitleControls = useAnimation();
  const paragraphControls = useAnimation();

  // Initial delay (1.5s)
  useEffect(() => {
    const timer1 = setTimeout(() => setStage("logo"), 1500);
    return () => clearTimeout(timer1);
  }, []);

  // Logo appear animation
  useEffect(() => {
    if (stage === "logo") {
      logoControls.start({
        opacity: 1,
        scale: 1,
        rotate: 0,
        transition: {
          duration: 1.8,
          ease: "easeInOut",
        }
      });
      const timer2 = setTimeout(() => setStage("typewriter"), 1800);
      return () => clearTimeout(timer2);
    }
  }, [stage]);

  // Typewriter effect
  useEffect(() => {
    if (stage === "typewriter") {
      let i = 0;
      const typing = setInterval(() => {
        setTypedText(fullTitle.slice(0, i+1));
        i++;
        if (i === fullTitle.length) {
          clearInterval(typing);
          setStage("moveLeft");
        }
      }, 150);
      return () => clearInterval(typing);
    }
  }, [stage]);

  // Move left with correct rotation
  useEffect(() => {
    if (stage === "moveLeft") {
      const calculateDistance = () => {
        const viewportWidth = window.innerWidth;
        const logoWidth = 360; // w-24 = 96px
        return viewportWidth/2 - 40 - logoWidth/2;
      };

      logoControls.start({
        x: -calculateDistance(),
        rotate: -360, // Correct clockwise rotation
        transition: {
          duration: 2,
          ease: "easeInOut",
        }
      });

      titleControls.start({
        x: -calculateDistance(),
        transition: {
          duration: 2,
          ease: "easeInOut",
        }
      }).then(() => {
        paragraphControls.start({
          opacity: 1,
          transition: {
            duration: 1,
          }
        });

        setTimeout(() => {
          subtitleControls.start({
            opacity: 1,
            transition: {
              duration: 0.8,
            }
          });
          
          if (onFinish) setTimeout(onFinish, 3000);
        }, 1000);
      });
    }
  }, [stage]);

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-[#2b1205] to-black flex items-center justify-center overflow-hidden relative">
      {/* Logo + Title Group */}
      <div className="absolute top-1/2 left-1/2  transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={logoControls}
          className="w-28 h-28 bg-gradient-to-tr from-orange-500 to-yellow-400 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,165,0,0.7)] mb-6"
        >
          <span className="text-5xl">🔱</span>
        </motion.div>

        <motion.h1
          initial={{ x: 0 }}
          animate={titleControls}
          className="text-5xl font-bold bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent tracking-wider"
        >
          {typedText}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={subtitleControls}
          className="relative left-[-470px] text-sm text-amber-300 italic mt-2"
        >
          Your sacred digital pilgrimage
        </motion.p>
      </div>

      {/* Paragraph */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={paragraphControls}
        className="absolute top-1/3 right-20 w-[40%]"
      >
        <div className="bg-black/40 p-6 rounded-xl border border-amber-800/30 backdrop-blur-sm">
          <p className="text-orange-200 leading-relaxed text-lg">
            Enter realms where ancient spirituality converges with immersive technology. 
            Our digital sanctuaries offer transformative journeys bridging 
            timeless wisdom with modern exploration.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default OpeningScreen;
