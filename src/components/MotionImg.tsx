import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const ScrollImage = ({ src, index }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <motion.img
      ref={ref}
      src={src}
      alt=""
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="scroll-img"
    />
  );
};

export default ScrollImage;