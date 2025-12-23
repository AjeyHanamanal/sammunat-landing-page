import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa'
import Container from '../components/Container'

const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-10">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/sammunat-logo.png"
            alt="Sammunat LLC logo"
            className="h-9 w-9 rounded-full object-contain"
          />
          <div>
            <h4 className="text-lg font-semibold text-white uppercase">Sammunat LLC</h4>
            <p className="text-sm text-slate-300">Building reliable web experiences.</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-white/80">
          <SocialLink href="https://www.linkedin.com" label="LinkedIn">
            <FaLinkedin />
          </SocialLink>
          <SocialLink href="https://github.com" label="GitHub">
            <FaGithub />
          </SocialLink>
          <SocialLink href="https://twitter.com" label="Twitter">
            <FaTwitter />
          </SocialLink>
        </div>
        <p className="text-xs text-slate-400">
          © {new Date().getFullYear()} Sammunat LLC. All rights reserved.
        </p>
      </Container>
    </footer>
  )
}

const SocialLink = ({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) => (
  <a
    aria-label={label}
    href={href}
    target="_blank"
    rel="noreferrer"
    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-lg transition hover:-translate-y-0.5 hover:bg-white/10"
  >
    {children}
  </a>
)

export default Footer

