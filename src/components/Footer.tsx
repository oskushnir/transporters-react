import footerLogo from "../icons/logo_footer.svg"
import phoneIcon from "../icons/footer_phone_icon.svg"
import emailIcon from "../icons/sms_icon.svg"
import facebookIcon from "../icons/facebook_icon.svg"
import instagramIcon from "../icons/instagram_icon.svg"
import dribbbleIcon from "../icons/dribbble_icon.svg"
import linkedinIcon from "../icons/linkedin_icon.svg"
import twitterIcon from "../icons/twitter_icon.svg"
import { useState } from "react"
import { SpredLine } from "./SpredLine"

const clientLinks = [
  { id: 1, label: "Головна", href: "#home" },
  { id: 2, label: "Про нас", href: "#about" },
  { id: 3, label: "Ціни", href: "#prices" },
  { id: 4, label: "Маршрути", href: "#routes" },
  { id: 5, label: "Політика приватності", href: "#privacy" }
]

const transporterLinks = [
  { id: 6, label: "Help Docs", href: "#help" },
  { id: 7, label: "Особистий кабінет", href: "#account" },
  { id: 8, label: "Оновлення", href: "#updates" },
  { id: 9, label: "Контакти", href: "#contacts" }
]

const socialMediaLinks = [
  { id: 10, name: "Facebook", icon: facebookIcon, href: "#facebook" },
  { id: 11, name: "Instagram", icon: instagramIcon, href: "#instagram" },
  { id: 12, name: "Dribbble", icon: dribbbleIcon, href: "#dribbble" },
  { id: 13, name: "LinkedIn", icon: linkedinIcon, href: "#linkedin" },
  { id: 14, name: "Twitter", icon: twitterIcon, href: "#twitter" }
]

export const Footer = () => {
  const [email, setEmail] = useState("")

  const handleSubmit = () => {
    setEmail("");
  }

  return (
    <footer className="flex col-span-4 md:col-span-6 lg:col-span-12 pt-8 md:pt-12 lg:pt-16 pb-6 md:pb-8 lg:pb-10 w-screen" style={{ backgroundColor: 'var(--color-footer-bg)', marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}>
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 xl:px-0">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12.5">
          <div className="flex flex-col gap-6 md:gap-8 lg:gap-10 lg:w-1/3">
            <a href="/" className="w-[160px] h-[29px] group">
              <img src={footerLogo} alt="footer-logo" className="w-[160px] h-[29px] transition-transform duration-300 group-hover:scale-105" />
            </a>

            <p className="text-[16px] md:text-[18px] lg:text-[20px] font-normal lg:w-[376px]" style={{ color: 'var(--color-bg-border-our-drivers)' }}>Платформа пошуку перевізників та бронювання поїздок</p>
          </div>

          <div className="flex flex-col gap-3 md:gap-4 lg:gap-4.5 lg:w-1/6">
            <h3 className="text-white text-base md:text-lg font-semibold">Клієнтам</h3>
            <ul className="flex flex-col gap-3 md:gap-4">
              {clientLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-[14px] md:text-[15px] lg:text-[16px] hover:text-white transition-all duration-300 hover:translate-x-1"
                    style={{ color: 'var(--color-bg-border-our-drivers)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 md:gap-4 lg:gap-4.5 lg:w-1/6">
            <h3 className="text-white text-base md:text-lg font-semibold">Перевізникам</h3>
            <ul className="flex flex-col gap-3 md:gap-4">
              {transporterLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-[14px] md:text-[15px] lg:text-[16px] hover:text-white transition-all duration-300 hover:translate-x-1"
                    style={{ color: 'var(--color-bg-border-our-drivers)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col lg:w-1/3">
            <div className="flex flex-col gap-3 md:gap-4 lg:gap-4.5">
              <h3 className="text-white text-base md:text-lg font-semibold">Зворотній зв'язок</h3>

              <p className="text-[14px] md:text-[15px] lg:text-[16px] font-normal lg:w-[306px]" style={{ color: 'var(--color-bg-border-our-drivers)' }}>Маєш пропозиції щодо покращення сервісу - пиши нам!</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 mt-6 md:mt-7 lg:mt-7.5">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Email Address"
                className="flex-1 h-[45px] md:h-[50px] border pl-3 md:pl-4 px-3 outline-none bg-white rounded transition-all duration-300 focus:ring-2 focus:ring-blue-500"
                style={{ borderColor: 'var(--color-bg-border-our-drivers)', color: 'var(--color-footer-input)' }}
              />

              <button onClick={handleSubmit} className="btn-register w-full sm:w-[133px] h-[45px] md:h-[50px] transition-all duration-300 hover:scale-105 hover:shadow-lg">Надіслати</button>
            </div>

            <div className="flex flex-col gap-2 md:gap-2.5 mt-4 md:mt-5">
              <div className="flex gap-2 items-center group">
                <img src={phoneIcon} alt="phone" className="w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:scale-110" />
                <a href="tel:+380735555555" type="phone" className="text-[14px] md:text-[15px] lg:text-[16px] transition-colors duration-300 hover:text-white" style={{ color: 'var(--color-footer-input)' }}>+38 (073) 555 55 55</a>
              </div>

              <div className="flex gap-2 items-center group">
                <img src={emailIcon} alt="email" className="w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:scale-110" />
                <a href="mailto:gmail@gmail.com" type="email" className="text-[14px] md:text-[15px] lg:text-[16px] transition-colors duration-300 hover:text-white" style={{ color: 'var(--color-footer-input)' }}>gmail@gmail.com</a>
              </div>
            </div>
          </div>
        </div>

        <SpredLine className="mt-12 md:mt-14 lg:mt-16 mb-8 md:mb-9 lg:mb-10.5 h-[2px]" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 md:gap-6">
          <p className="text-[14px] md:text-[15px] lg:text-[16px] font-medium text-center sm:text-left" style={{ color: 'var(--color-footer-rights-text)' }}>2024 @ Sprinters. All rights reserved.</p>

          <div className="flex gap-2">
            {socialMediaLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                className="flex h-7 w-7 md:h-8 md:w-8 items-center rounded-full justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg group"
                style={{ backgroundColor: 'var(--color-footer-social-media)' }}
              >
                <img src={link.icon} alt={link.name} className="w-3.5 h-3.5 md:w-4 md:h-4 icon-white transition-transform duration-300 group-hover:rotate-12" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}