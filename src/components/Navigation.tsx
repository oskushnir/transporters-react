import { useState } from "react";
import classNames from "classnames";

const links = [
  { href: "#home", label: "Головна" },
  { href: "#transporters", label: "Перевізникам" },
  { href: "#about", label: "Про нас" },
  { href: "#profile", label: "Профіль перевізника" },
]

const Link = ({ href, label, isActive, onClick, isMobile }: { href: string, label: string, isActive?: boolean, onClick?: () => void, isMobile?: boolean }) => {
  return (
    <li className={classNames(
      "nav-link-hover",
      {
        "nav-link-active": isActive && !isMobile,
        "nav-link-active-mobile": isActive && isMobile,
        "mb-4": isMobile
      }
    )}>
      <a
        href={href}
        onClick={onClick}
        className={classNames(
          "transition-colors duration-200",
          {
            "block py-3 px-4 text-lg hover:text-primary hover:bg-gray-50": isMobile,
            "hover:text-primary": !isMobile
          }
        )}
      >
        {label}
      </a>
    </li>
  )
}

const Navigation = ({ isMobile = false }: { isMobile?: boolean }) => {
  const [activeLink, setActiveLink] = useState<string | null>('#profile');

  return (
    <nav>
      <ul className={classNames(
        "font-semibold text-[16px] text-regular",
        {
          "flex gap-6": !isMobile,
          "space-y-6": isMobile
        }
      )}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            label={link.label}
            isActive={activeLink === link.href}
            onClick={() => setActiveLink(link.href)}
            isMobile={isMobile}
          />
        ))}
      </ul>
    </nav>
  )
}

export default Navigation