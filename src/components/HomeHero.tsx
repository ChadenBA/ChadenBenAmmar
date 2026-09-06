import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { BsPhone } from "react-icons/bs";
import { useTheme } from "@mui/material";
import DownloadCVButton from "@/components/DownloadCVButton";
import { Variants, motion } from "framer-motion";

const textVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.4,
      duration: 0.8,
      ease: "easeOut",
    },
  }),
};

const HomeHero = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const bgColor = isDark ? "bg-gray-900" : "bg-white";
  const textColor = isDark ? "text-white" : "text-gray-900";
  const accentGradient = "bg-gradient-to-r from-blue-500 to-purple-500";

  return (
    <section
      className={`flex min-h-screen flex-col-reverse items-center justify-between px-6 py-12 md:px-12 lg:flex-row ${bgColor} ${textColor}`}
    >
      {/* Hero Content */}
      <div className="flex-1 space-y-4 text-center lg:text-left">
        <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
          <span
            className={`bg-clip-text text-transparent ${accentGradient}`}
          >
            Chaden
          </span>{" "}
          Ben Ammar
        </h1>

        <motion.div
          className="mx-auto max-w-2xl space-y-3 text-base leading-relaxed sm:text-lg md:text-xl lg:mx-0"
          initial="hidden"
          animate="visible"
        >
          <motion.p custom={0} variants={textVariants}>
            DevSecOps & Cloud Engineer
          </motion.p>

          <motion.div custom={1} variants={textVariants} className="mt-3">
            🏆{" "}
            <span className="bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text font-bold text-transparent">
              Top 1% on TryHackMe
            </span>
          </motion.div>

          <motion.p custom={2} variants={textVariants}>
            <span className="font-medium">
              Building secure-by-design infrastructure with Terraform,
              Kubernetes, and CI/CD.
            </span>{" "}
            <span className="font-medium">
              Bridging the gap between fast software delivery and real
              security.
            </span>
          </motion.p>
        </motion.div>

        {/* Social Links */}
        <div className="mt-4 flex justify-center space-x-4 lg:justify-start">
          <a
            href="https://github.com/ChadenBA"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub className="cursor-pointer text-2xl transition-colors hover:text-blue-400 sm:text-3xl" />
          </a>

          <a
            href="https://linkedin.com/in/chaden-ben-ammar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="cursor-pointer text-2xl transition-colors hover:text-blue-400 sm:text-3xl" />
          </a>
        </div>

        {/* Contact Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
          <a
            href="mailto:youremail@example.com"
            className={`flex items-center justify-center rounded-lg px-4 py-2 text-white shadow-md transition-transform hover:scale-105 ${accentGradient}`}
          >
            <HiOutlineMail className="mr-2" />
            Contact Me
          </a>

          <a
            href="tel:+21699590388"
            className={`flex items-center justify-center rounded-lg px-4 py-2 shadow-md transition-transform hover:scale-105 ${
              isDark
                ? "bg-[#1f2937] text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            <BsPhone className="mr-2" />
            (+216) 99590388
          </a>

          <DownloadCVButton />
        </div>
      </div>

      {/* Profile Image */}
      <div className="mb-8 flex flex-1 justify-center lg:mb-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className={`rounded-full border-4 p-1 ${accentGradient}`}
        >
          <Image
            src="/images/Confident_Professional_Portrait-removebg-preview.png"
            alt="Chaden Ben Ammar"
            width={300}
            height={300}
            priority
            className="h-auto w-40 rounded-full sm:w-48 md:w-60 lg:w-72"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HomeHero;