import { motion } from "framer-motion";
import { Mail, MapPin, ArrowUpRight, Download } from "lucide-react";
import { profile, about, projects, skills } from "./data";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

function WhatsappIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M.06 24l1.69-6.16a11.87 11.87 0 0 1-1.6-5.95C.15 5.34 5.5 0 12.06 0a11.82 11.82 0 0 1 8.41 3.49 11.82 11.82 0 0 1 3.48 8.42c0 6.56-5.35 11.9-11.9 11.9a11.9 11.9 0 0 1-5.7-1.45L.06 24Zm6.6-3.8c1.68.998 3.28 1.6 5.4 1.6 5.45 0 9.9-4.43 9.9-9.88a9.8 9.8 0 0 0-2.9-7 9.79 9.79 0 0 0-6.99-2.9c-5.46 0-9.9 4.44-9.9 9.9 0 2.06.6 3.6 1.62 5.27l-1 3.66 3.77-.99v.34Zm11.97-5.62c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.03-.967-.272-.099-.47-.149-.669.149-.198.297-.767.967-.94 1.165-.174.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.174.198-.298.297-.496.099-.198.05-.372-.025-.521-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413Z" />
    </svg>
  );
}

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.2 3.44 9.6 8.21 11.16.6.11.82-.25.82-.56v-2.1c-3.34.71-4.04-1.58-4.04-1.58-.55-1.36-1.34-1.73-1.34-1.73-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.21 1.84 1.21 1.07 1.79 2.81 1.27 3.5.97.11-.76.42-1.27.76-1.56-2.67-.29-5.47-1.31-5.47-5.83 0-1.29.47-2.34 1.24-3.17-.12-.29-.54-1.46.12-3.05 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 3-.39c1.02 0 2.05.13 3 .39 2.29-1.53 3.3-1.21 3.3-1.21.66 1.59.24 2.76.12 3.05.77.83 1.24 1.88 1.24 3.17 0 4.53-2.81 5.53-5.49 5.82.43.36.82 1.08.82 2.18v3.23c0 .31.22.68.83.56C20.56 21.88 24 17.48 24 12.29 24 5.78 18.63.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="font-mono text-cyan text-sm">{index}</span>
      <h2 className="font-display text-2xl md:text-3xl font-semibold text-ice">
        {title}
      </h2>
      <div className="flex-1 h-px bg-edge ml-4" />
    </div>
  );
}

export default function App() {
  return (
    <div className="grain relative">
      {/* ---------- NAV ---------- */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-ink/70 border-b border-edge/50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#hero" className="font-display font-bold text-ice tracking-tight">
            HMP<span className="text-cyan">.</span>
          </a>
          <div className="hidden sm:flex items-center gap-8 font-mono text-sm text-mist">
            <a href="#sobre" className="hover:text-cyan transition-colors">sobre</a>
            <a href="#habilidades" className="hover:text-cyan transition-colors">habilidades</a>
            <a href="#projetos" className="hover:text-cyan transition-colors">projetos</a>
            <a href="#contato" className="hover:text-cyan transition-colors">contato</a>
          </div>
        </div>
      </nav>

      {/* ---------- HERO ---------- */}
      <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
        {/* fundo animado leve em CSS */}
        <div className="absolute inset-0 z-0">
          <div className="hero-grid absolute inset-0" />
          <div className="hero-glow hero-glow-1" />
          <div className="hero-glow hero-glow-2" />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent to-ink pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
          <motion.div
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}
          >
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-mono text-cyan text-sm mb-5 flex items-center gap-2"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-cyan animate-pulse" />
              Disponível para estágio
            </motion.p>
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-display text-5xl md:text-7xl font-bold text-ice leading-[1.05] mb-6 max-w-3xl"
            >
              Heitor{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan to-violet">
                Monteiro
              </span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-display text-xl md:text-2xl text-mist mb-4"
            >
              {profile.role}
            </motion.p>
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="text-mist/80 max-w-xl mb-10 leading-relaxed"
            >
              {profile.tagline}
            </motion.p>
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#projetos"
                className="px-6 py-3 rounded-lg bg-cyan text-ink font-medium hover:bg-cyan/90 transition-colors"
              >
                Ver projetos
              </a>
              <a
                href={profile.cv}
                download
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-edge text-ice font-medium hover:border-cyan hover:text-cyan transition-colors"
              >
                <Download size={18} /> Baixar CV
              </a>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-edge text-ice font-medium hover:border-[#25D366] hover:text-[#25D366] transition-colors"
              >
                <WhatsappIcon size={18} /> WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---------- SOBRE ---------- */}
      <section id="sobre" className="relative z-10 max-w-5xl mx-auto px-6 py-28">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel index="01" title="Sobre" />
          <div className="grid md:grid-cols-[1.4fr_1fr] gap-12">
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-mist leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <div className="space-y-5">
              <div className="relative">
                <img
                  src="/foto.jpeg"
                  alt="Heitor Monteiro Padovese"
                  className="w-40 h-40 rounded-2xl object-cover border border-edge"
                />
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-cyan/20 to-violet/20 blur-xl -z-10" />
              </div>
              {about.facts.map((f) => (
                <div key={f.label} className="border-l-2 border-cyan/40 pl-4">
                  <p className="font-mono text-xs text-mist/60 uppercase tracking-wider">
                    {f.label}
                  </p>
                  <p className="text-ice font-medium">{f.value}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ---------- HABILIDADES ---------- */}
      <section id="habilidades" className="relative z-10 max-w-5xl mx-auto px-6 py-28">
        <SectionLabel index="02" title="Habilidades" />
        <div className="space-y-12">
          {skills.map((group, gi) => (
            <motion.div
              key={group.category}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: gi * 0.05 }}
            >
              <h3 className="font-mono text-sm text-mist/70 uppercase tracking-wider mb-5">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="group flex items-center gap-3 bg-panel/50 border border-edge rounded-xl px-4 py-3 hover:border-cyan/50 hover:bg-panel transition-all"
                  >
                    <img
                      src={`${DEVICON}/${item.icon}.svg`}
                      alt={item.name}
                      width={28}
                      height={28}
                      loading="lazy"
                      className="grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
                    />
                    <span className="font-mono text-sm text-ice">{item.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------- PROJETOS ---------- */}
      <section id="projetos" className="relative z-10 max-w-5xl mx-auto px-6 py-28">
        <SectionLabel index="03" title="Projetos" />
        <div className="space-y-6">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group relative rounded-2xl border p-7 transition-all hover:border-cyan/50 ${
                proj.highlight
                  ? "bg-gradient-to-br from-panel to-ink border-cyan/30"
                  : "bg-panel/40 border-edge"
              }`}
            >
              {proj.highlight && (
                <span className="absolute top-7 right-7 font-mono text-xs text-cyan border border-cyan/40 rounded-full px-3 py-1">
                  destaque
                </span>
              )}
              <div className="flex items-baseline gap-4 mb-2">
                <h3 className="font-display text-2xl font-semibold text-ice">
                  {proj.title}
                </h3>
                <span className="font-mono text-xs text-mist/60">{proj.period}</span>
              </div>
              <p className="font-mono text-sm text-violet mb-4">{proj.role}</p>
              <p className="text-mist leading-relaxed mb-5 max-w-2xl">
                {proj.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {proj.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs text-ice/80 bg-edge/40 rounded-md px-2.5 py-1"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------- CONTATO ---------- */}
      <section id="contato" className="relative z-10 max-w-5xl mx-auto px-6 py-28">
        <SectionLabel index="04" title="Contato" />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="bg-panel/50 border border-edge rounded-2xl p-10 md:p-14 text-center"
        >
          <h3 className="font-display text-3xl md:text-4xl font-semibold text-ice mb-4">
            Vamos conversar
          </h3>
          <p className="text-mist mb-10 max-w-md mx-auto">
            Aberto a oportunidades de estágio em desenvolvimento full stack.
            Me chame por e-mail ou nas redes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#25D366] text-ink font-medium hover:bg-[#25D366]/90 transition-colors"
            >
              <WhatsappIcon size={18} /> WhatsApp
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan text-ink font-medium hover:bg-cyan/90 transition-colors"
            >
              <Mail size={18} /> E-mail
            </a>
            <a
              href={profile.cv}
              download
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-edge text-ice font-medium hover:border-cyan hover:text-cyan transition-colors"
            >
              <Download size={18} /> Baixar CV
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-edge text-ice font-medium hover:border-cyan hover:text-cyan transition-colors"
            >
              <LinkedinIcon size={18} /> LinkedIn <ArrowUpRight size={14} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-edge text-ice font-medium hover:border-cyan hover:text-cyan transition-colors"
            >
              <GithubIcon size={18} /> GitHub <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="relative z-10 border-t border-edge/50">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-mist/50">
            © 2026 {profile.name}
          </p>
          <p className="font-mono text-xs text-mist/50 flex items-center gap-1.5">
            <MapPin size={12} /> {profile.location}
          </p>
        </div>
      </footer>
    </div>
  );
}
