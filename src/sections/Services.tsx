import { motion } from 'framer-motion'
import Container from '../components/Container'
import SectionTitle from '../components/SectionTitle'
import { FiCode, FiFeather, FiLayers, FiServer, FiCloud } from 'react-icons/fi'

const services = [
  {
    title: 'Web Development',
    description: 'Robust, scalable web apps built with modern frameworks and best practices.',
    icon: <FiCode />,
  },
  {
    title: 'UI/UX Design',
    description: 'Human-centered design systems that feel effortless across every screen.',
    icon: <FiFeather />,
  },
  {
    title: 'Frontend Engineering',
    description: 'Pixel-perfect interfaces with performance budgets and accessibility baked in.',
    icon: <FiLayers />,
  },
  {
    title: 'Backend Integration',
    description: 'API design, integrations, and data modeling for resilient platforms.',
    icon: <FiServer />,
  },
  {
    title: 'Cloud Deployment',
    description: 'CI/CD, observability, and secure cloud infra to keep you shipping.',
    icon: <FiCloud />,
  },
]

const Services = () => {
  return (
    <section id="services" className="py-16">
      <Container className="space-y-12">
        <SectionTitle eyebrow="What we do">Full-stack services for ambitious teams</SectionTitle>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 shadow-glow-primary"
            >
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/10" />
              </div>
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-xl text-primary shadow-inner shadow-black/20">
                {service.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{service.description}</p>
              <div className="mt-4 text-sm font-semibold text-primary">Learn more →</div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Services

