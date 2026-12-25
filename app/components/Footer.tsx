import { Tangerine, Noto_Serif_JP } from 'next/font/google'
import Link from 'next/link'
import {
  FaFacebookF, FaYoutube, FaWhatsapp, FaInstagram,
  FaMobileAlt, FaEnvelope,
} from 'react-icons/fa'

const tangerine = Tangerine({ subsets: ['latin'], weight: ['700'] })
const notoSerif = Noto_Serif_JP({ subsets: ['latin'], weight: ['400', '700'] })

// Replace the placeholders below with the temple's real details
const PHONE = '+91 XXXXX XXXXX'
const EMAIL = 'your-email@example.com'

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/ISKCONYamunanagarofficial/', Icon: FaFacebookF, color: 'bg-[#1877F2]' },
  { label: 'YouTube', href: 'https://www.youtube.com/@ISKCON_Yamunanagar_official', Icon: FaYoutube, color: 'bg-[#CC0000]' },
  { label: 'WhatsApp', href: 'https://www.whatsapp.com/channel/0029Vb8Kgw1AjPXMrFrEmy15', Icon: FaWhatsapp, color: 'bg-[#1FA855]' },
  { label: 'Instagram', href: 'https://www.instagram.com/iskcon_yamunanagar_official/', Icon: FaInstagram, color: 'bg-[#C13584]' },
]

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Temple', href: '/temple' },
  { label: 'Darshan', href: '/darshan' },
  { label: 'Events', href: '/events' },
  { label: 'Courses', href: '/courses' },
  { label: 'Contact Us', href: '/contact' },

]

function Column({ title, children }: { title: string; children: React.ReactNode }) {  return (
    <div>
      <h2 className="mb-4 text-xl font-bold text-[#E5A93C]">{title}</h2>
      {children}
    </div>
  )
}

export default function Footer() {
  return (
    <footer className={`${notoSerif.className} border-t-2 border-[#E5A93C] bg-[#6B1E2E] text-white`}>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-left sm:grid-cols-2 lg:grid-cols-4">
        <Column title="Address">
          <address className="not-italic leading-8">
            Raghunath Puri / Basant Nagar, near Lal Dwara Road, Yamunanagar, Haryana 135001
          </address>
        </Column>

        <Column title="Contact">
          <ul className="space-y-2">
            <li>
              <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="inline-flex items-center gap-3 hover:text-[#E5A93C]">
                <FaMobileAlt aria-hidden="true" /> {PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-3 break-all hover:text-[#E5A93C]">
                <FaEnvelope aria-hidden="true" className="shrink-0" /> {EMAIL}
              </a>
            </li>
          </ul>
        </Column>

        <Column title="Quick Links">
          <ul className="space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-[#E5A93C]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Column>

        <Column title="Social">
          <div className="flex  gap-3 justify-start">
            {socials.map(({ label, href, Icon, color }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className={`${color} flex h-10 w-10 items-center justify-center rounded-full hover:opacity-80`}
              >
                <Icon />
              </a>
            ))}
          </div>
        </Column>
      </div>

      <p className={`${tangerine.className} border-t border-white/15 px-4 py-4 text-center text-3xl`}>
        Sri Sri Radha Kunj Bihari Mandir
      </p>
    </footer>
  )
}