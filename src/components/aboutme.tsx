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
          className={`text-lg leading-relaxed max-w-3xl mx-auto space-y-6 text-left ${
            isDark ? "text-gray-300" : "text-gray-600"
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p>
            👋 Hi, I am <span className={highlightClass}>Chaden Ben Ammar</span>, a
            Teleinformatics Engineer working across DevOps, DevSecOps, and
            Cloud Engineering. I like building infrastructure that's secure
            by default rather than secured as an afterthought and I am
            currently ranked in the{" "}
            <span className={highlightClass}>top 1% on TryHackMe</span>.
          </p>

          <p>
            Most of my hands-on work sits at the intersection of cloud and
            platform engineering: Kubernetes, Microsoft Azure and AKS,
            Docker, Terraform, Helm, Ansible, and GitOps. I care about
            infrastructure that's reproducible and portable, not
            click-ops that only lives in one engineer's head.
          </p>

          <p>
            On the DevSecOps side, that means CI/CD pipelines with security
            built into the pipeline itself infrastructure as code, container
            hardening, GitOps delivery with Argo CD, and secrets management
            with HashiCorp Vault, so credentials never end up hardcoded
            or floating around in plaintext configs.
          </p>

          <p>
            I also spend time on the{" "}
            <span className={highlightClass}>
              application and cloud security
            </span>{" "}
            side — vulnerability scanning, security testing, container
            security, and access control using tools like Trivy,
            SonarQube, Snyk, Burp Suite, Nmap, and Wireshark to catch
            issues before they ship rather than after.
          </p>

          <p>
            One of the more substantial projects I've worked on was a
            generative AI platform, where I helped lead its migration
            from a Docker Swarm deployment on a single VM to a proper{" "}
            <span className={highlightClass}>
              Kubernetes architecture on Azure AKS
            </span>
            , standing up the surrounding platform with Terraform,
            Ansible, Helm, Argo CD, Vault, Istio, and a Prometheus/Grafana/Loki
            observability stack along the way.
          </p>

          <p>
            What ties all of this together for me is automation, security
            by design, and observability taking infrastructure and
            security problems that are genuinely messy and turning them
            into something maintainable. I'm currently open to roles in{" "}
            <span className={highlightClass}>
              DevSecOps and Cloud Engineering
            </span>
            , including platform engineering and cloud security.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMe;