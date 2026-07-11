import { motion } from "motion/react";

type VisualizerState = "idle" | "listening" | "processing" | "speaking";

interface VisualizerProps {
  state: VisualizerState;
  emotion?: string;
}

export default function Visualizer({ state, emotion = "neutral" }: VisualizerProps) {
  // Emotion-based color themes
  const getTheme = () => {
    switch (emotion.toLowerCase()) {
      case "happy":
        return { color1: "#FBBF24", color2: "#F59E0B", shadow: "rgba(245, 158, 11, 0.6)" }; // Amber/Yellow
      case "sad":
        return { color1: "#60A5FA", color2: "#3B82F6", shadow: "rgba(59, 130, 246, 0.6)" }; // Blue
      case "angry":
        return { color1: "#EF4444", color2: "#B91C1C", shadow: "rgba(239, 68, 68, 0.6)" }; // Red
      case "sarcastic":
      case "witty":
        return { color1: "#D946EF", color2: "#A21CAF", shadow: "rgba(217, 70, 239, 0.6)" }; // Fuchsia
      case "dramatic":
        return { color1: "#8B5CF6", color2: "#6D28D9", shadow: "rgba(139, 92, 246, 0.6)" }; // Violet
      case "neutral":
      default:
        return { color1: "#2DD4BF", color2: "#0D9488", shadow: "rgba(45, 212, 191, 0.6)" }; // Teal
    }
  };

  const theme = getTheme();

  // Morphing blob animation variants
  const getBlobAnimation = () => {
    let duration = 6;
    let scalePath = [1, 1.05, 1, 0.95, 1];
    
    if (state === "speaking") {
      duration = emotion === "angry" ? 1.5 : emotion === "happy" ? 2 : 3;
      scalePath = [1, 1.15, 0.95, 1.1, 1];
    } else if (state === "listening") {
      duration = 3;
      scalePath = [1, 1.05, 1];
    } else if (state === "processing") {
      duration = 2;
      scalePath = [0.95, 1.02, 0.95];
    }

    return {
      borderRadius: [
        "60% 40% 30% 70% / 60% 30% 70% 40%",
        "30% 70% 70% 30% / 30% 30% 70% 70%",
        "70% 30% 40% 60% / 70% 60% 40% 30%",
        "40% 60% 30% 70% / 40% 40% 60% 60%",
        "60% 40% 30% 70% / 60% 30% 70% 40%"
      ],
      rotate: [0, 90, 180, 270, 360],
      scale: scalePath,
      transition: { 
        duration: duration, 
        repeat: Infinity, 
        ease: "linear" 
      }
    };
  };

  const getAuraAnimation = () => {
    const isSpeaking = state === "speaking";
    return {
      scale: isSpeaking ? [1.2, 1.5, 1.2] : [1.1, 1.2, 1.1],
      opacity: isSpeaking ? [0.3, 0.6, 0.3] : [0.2, 0.3, 0.2],
      rotate: [-360, 0],
      transition: {
        duration: isSpeaking ? 2 : 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    };
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
      
      {/* Outer Glow Aura */}
      <motion.div
        animate={getAuraAnimation()}
        className="absolute w-[60vmin] h-[60vmin] rounded-full blur-[60px]"
        style={{ 
          background: `linear-gradient(45deg, ${theme.color1}, ${theme.color2})`,
        }}
      />

      {/* Primary Morphing Blob */}
      <motion.div
        animate={getBlobAnimation()}
        className="absolute w-[40vmin] h-[40vmin] z-10"
        style={{
          background: `linear-gradient(-45deg, ${theme.color1}, ${theme.color2})`,
          boxShadow: `0 0 50px ${theme.shadow}`,
        }}
      >
        {/* Inner core for extra dimension */}
        <div 
          className="absolute inset-2 rounded-full opacity-60 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle, transparent 30%, ${theme.color1} 100%)`
          }}
        />
      </motion.div>

      {/* Floating Particles (if speaking or processing) */}
      {(state === "speaking" || state === "processing") && (
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute w-[70vmin] h-[70vmin]"
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 md:w-3 md:h-3 rounded-full blur-[1px]"
              style={{
                top: `${50 + 40 * Math.sin((i * Math.PI) / 3)}%`,
                left: `${50 + 40 * Math.cos((i * Math.PI) / 3)}%`,
                backgroundColor: theme.color1,
                boxShadow: `0 0 10px ${theme.color2}`
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.4, 1, 0.4]
              }}
              transition={{
                duration: 1 + i * 0.2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.div>
      )}

      {/* Center Label */}
      <div 
        className="absolute z-20 font-medium tracking-[0.2em] text-xs md:text-sm text-white/80 drop-shadow-md uppercase mt-[50vmin]"
      >
        {emotion !== "neutral" && state === "speaking" ? emotion : "SONA"}
      </div>
    </div>
  );
}
