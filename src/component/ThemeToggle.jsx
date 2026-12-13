import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";



function ThemeToggle() {
 /*
 defualt light theme 
 const [theme, setTheme] = useState(
  () => document.documentElement.getAttribute("data-theme") || "light"
);
*/

 //defult dark theme
const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-theme") || "dark"
  );


  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle light / dark theme"
      className="neon-btn-ghost h-10 w-10 rounded-xl flex items-center justify-center text-lg overflow-hidden"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 16, opacity: 0, rotate: -60 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -16, opacity: 0, rotate: 60 }}
          transition={{ duration: 0.2 }}
          className="text-pink"
        >
          {theme === "dark" ? <FiSun /> : <FiMoon />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

export default ThemeToggle;