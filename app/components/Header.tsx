'use client'

import {Tangerine,Noto_Serif_JP} from 'next/font/google'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  FaFacebookF, FaYoutube, FaWhatsapp, FaInstagram,
  FaBars, FaTimes,
} from 'react-icons/fa'


const tangerine=Tangerine({
    subsets:['latin'],
    weight:['400','700'],
    variable:'--font-tangerine',
})
const noto_serif_jp=Noto_Serif_JP({

})

// Replace the placeholders below with the temple's real details
const PHONE = '+91 XXXXX XXXXX'
const EMAIL = 'your-email@example.com'
const ADDRESS =
  'Raghunath Puri / Basant Nagar, near Lal Dwara Road, Yamunanagar, Haryana 135001'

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

function Brand() {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-3 md:gap-5">
      <Image
        src="/images/ISKCONYamunanagarLogo.png"
        alt="ISKCON Yamunanagar logo"
        width={96}
        height={96}
        priority
        className="h-18 w-18 shrink-0 object-contain md:h-32 md:w-32"
      />
      <span className="font-serif text-[#6B1E2E]">
        <span className={`${tangerine.className} block text-3xl font-bold leading-tight sm:text-3xl md:text-5xl`}
        style={{ WebkitTextStroke: '0.4px' }}>
          Sri Sri Radha Kunj Bihari Mandir
        </span>
      </span>
    </Link>
  )
}

function Socials() {
  return (
    <div className="flex gap-3">
      {socials.map(({ label, href, Icon, color }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target="_blank"
          rel="noopener noreferrer"
          className={`${color} flex h-9 w-9 items-center justify-center rounded-full text-white hover:opacity-80`}
        >
          <Icon />
        </a>
      ))}
    </div>
  )
}

function Contact() {
  return (
    <address className="text-sm not-italic text-slate-700">
      <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="block hover:text-[#6B1E2E]">
        {PHONE}
      </a>
      <a href={`mailto:${EMAIL}`} className="block break-all hover:text-[#6B1E2E]">
        {EMAIL}
      </a>
      {/* <p className="mt-1 max-w-xs md:ml-auto">{ADDRESS}</p> */}
    </address>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      {/* Desktop top section: scrolls away */}
      <header className="hidden bg-linear-to-b from-[#FBE3B5] to-[#FFF8EA] md:block" id="top">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4">
          <Brand />
          <div className="flex flex-col items-end gap-2 text-right">
            <Socials />
            <Contact />
          </div>
        </div>
      </header>

      {/* Stays at the top while scrolling */}
      <nav className={`${noto_serif_jp.className} text-xl  sticky top-0 z-50 shadow-md`}>
        {/* Mobile bar */}
        <div className="flex items-center justify-between gap-3 bg-linear-to-b from-[#FBE3B5] to-[#FFF8EA] px-4 py-1 pt-2 md:hidden">
          <Brand />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="shrink-0 rounded p-2 text-2xl text-[#6B1E2E]"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Desktop menu */}
        <>
          <div className="hidden items-center justify-center gap-10 bg-[#6B1E2E] py-1.5 font-bold text-white md:flex ">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-[#E5A93C]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              className="rounded-full bg-[#E5A93C] px-6 py-2 text-[#2E1A12] hover:bg-[#F4C15D] font-bold"
            >
              Donate
            </Link>
          </div>
          <div className="h-0.5 bg-[#E5A93C]"></div>
        </>

        {/* Mobile menu */}
        {open && (
          <div className="max-h-[calc(100dvh-5rem)] overflow-y-auto bg-white md:hidden">
            <div className="flex flex-col bg-[#6B1E2E] px-4 py-3 text-white">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="border-b border-white/15 py-3 font-bold"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/donate"
                onClick={close}
                className="mt-4 rounded-full bg-[#E5A93C] py-3 text-center font-bold text-[#2E1A12]"
              >
                Donate
              </Link>
            </div>
            <div className="space-y-3 px-4 py-4">
              <Socials />
              <Contact />
            </div>
          </div>
        )}
      </nav>
    </>
  );
}