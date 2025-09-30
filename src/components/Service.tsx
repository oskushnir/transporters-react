import airConditionerIcon from "../icons/fan_icon.svg"
import wifiIcon from "../icons/wifi_icon.svg"
import tvIcon from "../icons/monitor_icon.svg"
import toiletIcon from "../icons/wc_icon.svg"
import comfortableSeatsIcon from "../icons/sofa_icon.svg"
import petTransportIcon from "../icons/hands_icon.svg"

const services = [
  {
    id: 20,
    name: "Кондиціонер",
    icon: airConditionerIcon,
    description: "Комфортна температура в салоні"
  },
  {
    id: 21,
    name: "Wi-Fi",
    icon: wifiIcon,
    description: "Безкоштовний інтернет"
  },
  {
    id: 22,
    name: "TV",
    icon: tvIcon,
    description: "Розваги під час поїздки"
  },
  {
    id: 23,
    name: "Туалет",
    icon: toiletIcon,
    description: "Зручності в дорозі"
  },
  {
    id: 24,
    name: "Зручні сидіння",
    icon: comfortableSeatsIcon,
    description: "Максимальний комфорт"
  },
  {
    id: 25,
    name: "Перевозимо тварин",
    icon: petTransportIcon,
    description: "Безпечна перевозка домашніх улюбленців",
  }
]

export const Service = () => {
  return (
    <section className="col-span-4 md:col-span-6 lg:col-span-12 pb-8 md:pb-12 lg:pb-18">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="section-title text-2xl sm:text-3xl lg:text-4xl">Сервіс</h1>
          <p className="text-regular text-sm sm:text-base lg:text-[16px] font-normal">Найкращі умови для вашого комфорту</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 sm:gap-6 lg:gap-8">
          {services.map((service) => (
            <div key={service.id} className="flex items-center gap-2 sm:gap-3 lg:gap-3 flex-1 sm:flex-none">
              <img
                src={service.icon}
                alt={service.name}
                className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex-shrink-0"
              />

              <h3 className="text-[16px] sm:text-[18px] lg:text-[24px] font-semibold" style={{ color: 'var(--color-breadcrumbs-text-active)' }}>
                {service.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}