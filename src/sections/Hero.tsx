import { motion } from 'framer-motion'
import Container from '../components/Container'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-hero-glow pb-20 pt-32 md:pt-36"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent" />
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-primary/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-accent/25 blur-[130px]" />
      <Container className="relative z-10 grid items-center gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-primary ring-1 ring-white/10"
          >
            Full-stack product studio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl"
          >
            Building Modern, Scalable &amp; High-Performance Web Solutions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="max-w-2xl text-lg leading-relaxed text-slate-200"
          >
            Sammunat LLC crafts digital products that feel effortless. We blend
            engineering rigor, thoughtful design, and cloud-native architectures to
            deliver fast, reliable experiences your users love.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-glow-primary transition hover:-translate-y-0.5 hover:shadow-glow-accent"
            >
              Get Started
            </a>
            <a
              href="#services"
              className="rounded-full px-5 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 transition hover:-translate-y-0.5 hover:bg-white/5"
            >
              View Our Work
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative grid w-full gap-6 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-black/40" />
            <div className="relative grid grid-cols-2 gap-4 text-sm text-white sm:grid-cols-4">
              {['Performance', 'Reliability', 'Accessibility', 'Scalability'].map((item) => (
                <motion.button
                  key={item}
                  type="button"
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="group flex items-center justify-center rounded-xl bg-black/40 px-4 py-3 text-center font-semibold ring-1 ring-white/10 hover:bg-black/70"
                >
                  <span className="relative">
                    {item}
                    <span className="absolute inset-x-0 -bottom-1 mx-auto h-0.5 w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
                  </span>
                </motion.button>
              ))}
            </div>
            <p className="relative text-sm text-slate-200">
              Launch-ready builds in weeks, not months — with quality baked in.
            </p>
          </motion.div>
        </div>
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            className="gradient-border rounded-3xl bg-gradient-to-br from-white/5 via-white/0 to-white/5 p-1"
          >
            <div className="glass relative overflow-hidden rounded-3xl px-6 py-8">
              <div className="absolute right-10 top-10 h-24 w-24 rounded-full bg-primary/30 blur-3xl" />
              <div className="absolute -left-6 bottom-12 h-28 w-28 rounded-full bg-accent/30 blur-3xl" />
              <div className="relative flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-white/80">Delivery Health</span>
                  <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                    Live
                  </span>
                </div>
                <div className="grid gap-4">
                  <Metric label="Uptime" value="99.98%" />
                  <Metric label="TTFB" value="130ms" />
                  <Metric label="Core Web Vitals" value="Good" />
                  <Metric label="Deploy cadence" value="Weekly" />
                </div>
                <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="flex items-center gap-3">
                    <img
                      src="/sammunat-logo.png"
                      alt="Sammunat LLC logo"
                      className="h-10 w-10 rounded-full object-contain"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">Sammunat LLC</p>
                      <p className="text-xs text-slate-300">Product Engineering Partner</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

const Metric = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
    <span className="text-sm text-slate-300">{label}</span>
    <span className="text-sm font-semibold text-white">{value}</span>
  </div>
)

export default Hero

