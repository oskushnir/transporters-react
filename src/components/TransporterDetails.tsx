import facebookIcon from "../icons/facebook_icon.svg"
import twitterIcon from "../icons/twitter_icon.svg"
import sprinterImage1 from "../images/sprinter_image_1.png"
import sprinterImage2 from "../images/sprinter_image_2.png"
import sprinterImage3 from "../images/sprinter_image_3.png"
import franceFlag from "../icons/france_icon.svg"
import italyFlag from "../icons/italy_icon.svg"
import germanyFlag from "../icons/germany_icon.svg"
import niderlandsFlag from "../icons/niderlands_icon.svg"
import spainFlag from "../icons/spain_icon.svg"
import chevronDownIcon from "../icons/chevron_down_icon.svg"
import { Calendar } from "./Calendar"
import { SpredLine } from "./SpredLine"

const sprinterImages = [
  {
    id: 1,
    src: sprinterImage1,
    alt: "Sprinter van 1"
  },
  {
    id: 2,
    src: sprinterImage2,
    alt: "Sprinter van 2"
  },
  {
    id: 3,
    src: sprinterImage3,
    alt: "Sprinter van 3"
  }
]

const countries = [
  {
    id: 15,
    flag: franceFlag,
    name: "Франція"
  },
  {
    id: 16,
    flag: italyFlag,
    name: "Італія"
  },
  {
    id: 17,
    flag: germanyFlag,
    name: "Німеччина"
  },
  {
    id: 18,
    flag: niderlandsFlag,
    name: "Нідерланди"
  },
  {
    id: 19,
    flag: spainFlag,
    name: "Іспанія"
  }
]

export const TransporterDetails = () => {
  return (
    <section className="col-span-4 md:col-span-6 lg:col-span-12 py-8 md:py-12 lg:py-18">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 overflow-hidden">
        <div className="flex flex-col gap-6 lg:gap-10 w-full lg:max-w-[778px]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <h1 className="section-title">Опис перевізника</h1>

              <p className="text-regular text-[16px] font-normal">Stripe is a software platform for starting and running internet businesses. Millions of businesses rely on Stripe’s software tools to accept payments, expand globally, and manage their businesses online. Stripe has been at the forefront of expanding internet commerce, powering new business models, and supporting the latest platforms, from marketplaces to mobile commerce sites. We believe that growing the GDP of the internet is a problem rooted in code and design, not finance. Stripe is built for developers, makers, and creators. We work on solving the hard technical problems necessary to build global economic infrastructure—from designing highly reliable systems to developing advanced machine learning algorithms to prevent fraud.</p>
            </div>

            <div className="flex flex-col gap-4">
              <h1 className="section-title">Ми у соц. мережах</h1>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://www.twitter.com/stripe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-4 items-center border p-2 transition-all duration-300 hover:shadow-lg hover:scale-105 hover:bg-blue-50"
                  style={{ borderColor: 'var(--color-text-primary)' }}
                >
                  <img src={twitterIcon} alt="Twitter" className="transition-transform duration-300 hover:scale-110" />

                  <p className="text-primary text-[16px] font-medium transition-colors duration-300 hover:text-blue-600">twitter.com/stripe</p>
                </a>

                <a
                  href="https://www.facebook.com/stripe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-4 items-center border p-2 transition-all duration-300 hover:shadow-lg hover:scale-105 hover:bg-blue-50"
                  style={{ borderColor: 'var(--color-text-primary)' }}
                >
                  <img src={facebookIcon} alt="Facebook" className="transition-transform duration-300 hover:scale-110" />
                  <p className="text-primary text-[16px] font-medium transition-colors duration-300 hover:text-blue-600">facebook.com/StripeHQ</p>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-start gap-4">
              {sprinterImages.map((image) => (
                <div key={image.id} className="relative overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-[240px] object-contain hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:gap-4 w-full lg:w-auto">
          <div className="flex flex-col gap-6">
            <h1 className="section-title">Обслуговуємо країни</h1>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                {countries.map((country) => (
                  <div key={country.id} className="flex gap-3.5 items-center">
                    <img src={country.flag} alt={`${country.name} flag`} className="w-6 h-4 flex-shrink-0" />
                    <p className="text-regular text-[16px] font-normal">{country.name}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 items-center cursor-pointer group transition-all duration-300 hover:bg-gray-50 hover:shadow-md rounded-lg p-2 -m-2">
                <p className="text-primary text-[16px] font-semibold transition-colors duration-300 group-hover:text-blue-600">Усі країни</p>
                <img src={chevronDownIcon} alt="chevron-down-icon" className="w-5 h-5 transition-transform duration-300 group-hover:rotate-180" />
              </div>
            </div>

            <SpredLine />
          </div>

          <div className="flex flex-col gap-6">
            <h1 className="section-title">Календар поїздок</h1>

            <div className="w-full lg:w-auto">
              <Calendar />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}