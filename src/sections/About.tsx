import { motion } from 'framer-motion'
import Container from '../components/Container'
import SectionTitle from '../components/SectionTitle'

const About = () => {
  return (
    <section id="about" className="relative overflow-hidden py-16">
      <div className="pointer-events-none absolute left-12 top-8 h-64 w-64 rounded-full bg-accent/15 blur-[120px]" />
      <div className="pointer-events-none absolute right-12 bottom-0 h-64 w-64 rounded-full bg-primary/15 blur-[120px]" />
      <Container className="relative space-y-10">
        <SectionTitle eyebrow="About Sammunat LLC" align="left">
          We build digital products with clarity, craft, and care
        </SectionTitle>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4 text-lg leading-relaxed text-slate-200"
          >
            <p>
              We are a boutique web engineering team focused on building products that scale
              gracefully. From discovery to launch, we pair sharp product thinking with world-class
              engineering to create experiences that feel effortless.
            </p>
            <p>
              Our approach is collaborative, transparent, and quality-driven. We favor modern stacks,
              automation, and observability so your team can ship faster with confidence.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-slate-200">
              {['Design systems', 'Performance budgets', 'Cloud-native', 'DX first', 'Security'].map(
                (pill) => (
                  <span
                    key={pill}
                    className="rounded-full bg-white/10 px-4 py-2 font-semibold ring-1 ring-white/10"
                  >
                    {pill}
                  </span>
                ),
              )}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-white/0 to-white/5 p-1"
          >
            <div className="glass relative h-full rounded-3xl p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.16),transparent_45%)]" />
              <div className="relative flex h-full flex-col gap-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">Engagement snapshot</p>
                  <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                    In progress
                  </span>
                </div>
                <div className="grid gap-3 text-sm text-slate-200">
                  <Insight label="Sprint velocity" value="18 pts / week" />
                  <Insight label="Design → Dev handoff" value="2 days" />
                  <Insight label="Accessibility audits" value="WCAG AA" />
                  <Insight label="Cloud spend optimized" value="~22%" />
                </div>
                <div className="mt-auto rounded-2xl bg-white/5 p-4 text-sm leading-relaxed text-slate-200 ring-1 ring-white/10">
                  “Sammunat moves quickly while keeping quality uncompromised. They ship with intent
                  and care about the details.”
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

const Insight = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
    <span>{label}</span>
    <span className="font-semibold text-white">{value}</span>
  </div>
)

export default About

