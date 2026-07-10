import { motion } from "framer-motion";

const PageWrapper = ({ children }) => {
  return (
    <div style={{ position: "relative", overflow: "hidden", minHeight: "100vh" }}>
      {/* Overlay الملون */}
      <motion.div
        initial={{ x: "100%", opacity: 1 }}
        animate={{ x: ["100%", "0%", "0%"], opacity: [1, 1, 0] }}
        exit={{ x: ["0%", "-100%"], opacity: [1, 1] }}
        transition={{ duration: 0.9, ease: "easeInOut", times: [0, 0.8, 1] }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#6341af", // لون الموقع
          zIndex: 8,
          pointerEvents: "none", // ما يمنع التفاعل بعد ما يختفي
        }}
      />

      {/* المحتوى مع Blur + Slide */}
      <motion.div
        initial={{ opacity: 0, x: 60, filter: "blur(12px)" }}
        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, x: -60, filter: "blur(12px)" }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
          delay: 0.2, // يتأخر شوي ليظهر بعد مرور المربع
        }}
        style={{ position: "relative", zIndex: 10 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default PageWrapper;
