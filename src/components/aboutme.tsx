import React from "react";
import { useTheme } from "@mui/material";
import { motion } from "framer-motion";

const AboutMe: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const accentGradient = "bg-gradient-to-r from-blue-500 to-purple-500";

  const highlightClass = `font-bold ${accentGradient} text-transparent bg-clip-text`;

  return (
    <section
      className={`py-12 px-6 transition-colors duration-300 ${
        isDark ? "bg-gray-900" : "bg-white"
      }`}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className={`text-3xl font-bold mb-6 transition-colors duration-300 ${
            isDark ? "text-white" : "text-gray-800"
          }`}
        >
          About Me
        </h2>

        <motion.div
          className={`text-lg leading-relaxed max-w-3xl mx-auto ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p>
            👋 Hi, I’m{" "}
            <span className={highlightClass}>Chaden Ben Ammar</span>, a{" "}
            <span className="font-semibold">
              Teleinformatics Engineer
            </span>{" "}
            specializing in{" "}
            <span className={highlightClass}>
              DevOps, DevSecOps, Cloud Engineering, and Cybersecurity
            </span>
            .
          </p>

          <br />

          <p>
            I build and automate{" "}
            <span className={highlightClass}>
              secure, scalable, and reliable cloud-native infrastructure
            </span>
            , with hands-on experience across{" "}
            <span className="font-semibold">
              Kubernetes, Microsoft Azure, AKS, Docker, Terraform, Helm,
              Ansible, and GitOps
            </span>
            .
          </p>

          <br />

          <p>
            My DevOps and DevSecOps experience includes{" "}
            <span className="font-semibold">
              CI/CD automation, Infrastructure as Code, containerization,
              Kubernetes orchestration, GitOps with Argo CD, and secure
              secrets management with HashiCorp Vault
            </span>
            .
          </p>

          <br />

          <p>
            I also focus on{" "}
            <span className={highlightClass}>
              cloud and application security
            </span>
            , with experience in vulnerability scanning, security testing,
            container security, access control, and integrating security
            practices into CI/CD workflows using tools such as{" "}
            <span className="font-semibold">
              Trivy, SonarQube, Snyk, Burp Suite, Nmap, and Wireshark
            </span>
            .
          </p>

          <br />

          <p>
            One of my key engineering projects was{" "}
            <span className={highlightClass}>OLIA</span>, a Generative AI
            platform where I contributed to the evolution from a{" "}
            <span className="font-semibold">
              Docker Swarm-based deployment on a virtual machine
            </span>{" "}
            toward a{" "}
            <span className="font-semibold">
              Kubernetes architecture on Azure AKS
            </span>
            , using Terraform, Ansible, Helm, Argo CD, Vault, Istio, and
            observability tools such as Prometheus, Grafana, and Loki.
          </p>

          <br />

          <p>
            I’m driven by{" "}
            <span className={highlightClass}>
              automation, security by design, infrastructure portability,
              observability, and continuous learning
            </span>
            . I enjoy turning complex infrastructure and security challenges
            into practical, maintainable solutions.
          </p>

          <br />

          <p>
            🎯 I’m open to opportunities in{" "}
            <span className={highlightClass}>
              DevOps, DevSecOps, Cloud Engineering, Platform Engineering,
              and Cloud Security
            </span>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMe;