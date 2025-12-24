import { motion } from "framer-motion";

export const ScrollReveal = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }} // يبدأ السكشن مختفيًا ومنخفضًا قليلاً
      whileInView={{ opacity: 1, y: 0 }} // عند السكرول، يظهر ويرتفع لمكانه الطبيعي
      viewport={{ once: true, margin: "-100px" }} // يعمل مرة واحدة فقط عند التمرير
      transition={{ duration: 0.8, ease: "easeOut" }} // حركة ناعمة وسريعة
    >
      {children}
    </motion.div>
  );
};
export default ScrollReveal