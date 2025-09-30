import companyLogo from "../icons/company_logo.svg"
import websiteIcon from "../icons/website_icon.svg"
import phoneIcon from "../icons/phone_icon.svg"
import flameIcon from "../icons/flame_icon.svg"
import peopleIcon from "../icons/people_icon.svg"
import trainIcon from "../icons/train_icon.svg"
import locationIcon from "../icons/location_icon.svg"
import houseIcon from "../icons/house_icon.svg"

const transporterData = [
  {
    icon: flameIcon,
    label: "На ринку від:",
    value: "Травень 31, 2011"
  },
  {
    icon: peopleIcon,
    label: "Перевезених пасажирів",
    value: "4000+"
  },
  {
    icon: trainIcon,
    label: "Автопарк",
    value: "8 бусів"
  },
  {
    icon: locationIcon,
    label: "Обслуговуємо",
    value: "8 країн"
  },
  {
    icon: houseIcon,
    label: "Місто",
    value: "Львів"
  }
]

export const TransporterProfile = () => {
  return (
    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6 pb-8 lg:pb-18">
      <img src={companyLogo} alt="transporter-profile" className="w-16 h-16 lg:w-auto lg:h-auto" />

      <div className="flex flex-col gap-3 lg:gap-3 w-full">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold"
            style={{ color: 'var(--color-breadcrumbs-text-active)' }}
          >
            Stripe
          </h1>
          <p
            className="text-primary text-[14px] sm:text-[16px] font-normal border border-primary px-3 py-1 h-[26px] flex items-center gap-2">
            43 Поїздок
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start sm:items-center">
          <div className="flex gap-2 items-center">
            <img src={websiteIcon} alt="website-icon" className="w-4 h-4" />
            <a href="https://stripe.com" target="_blank" rel="noopener noreferrer" className="text-primary text-[14px] sm:text-[16px] font-semibold break-all">https://stripe.com</a>
          </div>

          <div className="flex gap-2 items-center">
            <img src={phoneIcon} alt="phone-icon" className="w-4 h-4" />
            <a href="tel:+380735555555" className="text-primary text-[14px] sm:text-[16px] font-semibold">+38 (073) 555 55 55</a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-8">
          {transporterData.map((item, index) => (
            <div key={index} className="flex gap-2 items-center">
              <div className="w-8 h-8 lg:w-11 lg:h-11 flex items-center justify-center">
                <img src={item.icon} alt={`${item.label}-icon`} className="w-full h-full" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm text-gray-600">{item.label}</span>
                <span className="text-xs sm:text-sm font-bold" style={{ color: 'var(--color-breadcrumbs-text-active)' }}>
                  {item.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}