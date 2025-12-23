import type { PropsWithChildren } from 'react'
import { motion } from 'framer-motion'

type SectionTitleProps = PropsWithChildren<{
  eyebrow?: string
  align?: 'left' | 'center'
}>

const SectionTitle = ({ eyebrow, align = 'center', children }: SectionTitleProps) => {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-sm font-medium text-primary ring-1 ring-white/10"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="text-3xl font-bold leading-tight text-white md:text-4xl"
      >
        {children}
      </motion.h2>
    </div>
  )
}

export default SectionTitle

