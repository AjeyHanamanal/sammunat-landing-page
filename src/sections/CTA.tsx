import { motion } from 'framer-motion'
import Container from '../components/Container'

const CTA = () => {
  return (
    <section id="contact" className="py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-cta-gradient p-10 shadow-glow-accent"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.16),transparent_30%)]" />
          <div className="relative flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
                Ready to build
              </p>
              <h3 className="text-3xl font-bold leading-tight">
                Let’s Build Something Amazing Together
              </h3>
              <p className="max-w-2xl text-base text-white/80">
                Tell us about your goals and we’ll craft a roadmap to launch with confidence.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:hello@sammunat.com"
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary shadow-lg shadow-black/20 transition hover:-translate-y-0.5"
              >
                Contact Us
              </a>
              <a
                href="#services"
                className="rounded-full border border-white/50 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                Explore Services
              </a>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

export default CTA

