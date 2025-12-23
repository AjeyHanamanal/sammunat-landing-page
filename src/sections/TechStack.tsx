import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import Container from '../components/Container'
import SectionTitle from '../components/SectionTitle'
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiMongodb,
  SiAmazon,
} from 'react-icons/si'

const techs = [
  { name: 'HTML', icon: <SiHtml5 className="text-orange-400" /> },
  { name: 'CSS', icon: <SiCss3 className="text-sky-400" /> },
  { name: 'JavaScript', icon: <SiJavascript className="text-yellow-300" /> },
  { name: 'React', icon: <SiReact className="text-cyan-300" /> },
  { name: 'Next.js', icon: <SiNextdotjs className="text-white" /> },
  { name: 'Node.js', icon: <SiNodedotjs className="text-green-400" /> },
  { name: 'MongoDB', icon: <SiMongodb className="text-emerald-400" /> },
  { name: 'AWS', icon: <SiAmazon className="text-amber-300" /> },
]

const TechStack = () => {
  const loop = [...techs, ...techs]

  return (
    <section id="tech" className="relative overflow-hidden py-16">
      <Container className="relative z-10 space-y-10">
        <SectionTitle eyebrow="Our Toolkit">Tech stack that scales with you</SectionTitle>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow-primary">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          <motion.div
            className="flex min-w-max gap-4"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
          >
            {loop.map((tech, idx) => (
              <TechCard key={`${tech.name}-${idx}`} {...tech} />
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

const TechCard = ({ name, icon }: { name: string; icon: ReactNode }) => (
  <motion.div
    whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(14,165,233,0.25)' }}
    className="glass flex min-w-[160px] items-center gap-3 rounded-2xl px-4 py-3 text-white"
  >
    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-2xl">
      {icon}
    </div>
    <div>
      <p className="text-sm font-semibold">{name}</p>
      <p className="text-xs text-muted">Production ready</p>
    </div>
  </motion.div>
)

export default TechStack

