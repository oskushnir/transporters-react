import driver1Image from "../images/first_avatar.png"
import driver2Image from "../images/second_avatar.png"
import instagramIcon from "../icons/instagram_icon.svg"
import linkedinIcon from "../icons/linkedin_icon.svg"
import { SpredLine } from "./SpredLine"

const drivers = [
  {
    id: 30,
    name: "Олександр",
    experience: "5 років",
    image: driver1Image,
    socialMedia: {
      instagram: "https://instagram.com/oleksandr_driver",
      linkedin: "https://linkedin.com/in/oleksandr-petrenko"
    }
  },
  {
    id: 31,
    name: "Володимир",
    experience: "7 років",
    image: driver1Image,
    socialMedia: {
      instagram: "https://instagram.com/vladimir_driver",
      linkedin: "https://linkedin.com/in/volodymyr-sydorenko"
    }
  },
  {
    id: 32,
    name: "Ірина",
    experience: "1 рік",
    image: driver1Image,
    socialMedia: {
      instagram: "https://instagram.com/irina_driver",
      linkedin: "https://linkedin.com/in/irina-kovalenko"
    }
  },
  {
    id: 33,
    name: "Михайло",
    experience: "1 рік",
    image: driver1Image,
    socialMedia: {
      instagram: "https://instagram.com/mykhailo_driver",
      linkedin: "https://linkedin.com/in/mykhailo-melnyk"
    }
  },
  {
    id: 34,
    name: "Олег",
    experience: "4 роки",
    image: driver1Image,
    socialMedia: {
      instagram: "https://instagram.com/oleg_driver",
      linkedin: "https://linkedin.com/in/oleg-petrov"
    }
  },
  {
    id: 5,
    name: "Юлія",
    experience: "2 роки",
    image: driver2Image,
    socialMedia: {
      instagram: "https://instagram.com/yulia_driver",
      linkedin: "https://linkedin.com/in/yulia-shevchenko"
    }
  },
]

export const OurDrivers = () => {
  return (
    <section className="col-span-4 md:col-span-6 lg:col-span-12 py-8 md:py-12 lg:py-18">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h1 className="section-title">Наші водії</h1>

          <p className="text-primary text-[16px] font-normal cursor-pointer">Усі водії(7)</p>
        </div>

        <div className="flex flex-col md:flex-row lg:flex-row gap-4">
          {drivers.map((driver) => (
            <div key={driver.id} className="flex flex-col gap-2.5 border border-divider rounded-[4px] flex-1 transition-all duration-300 hover:shadow-lg hover:scale-105 hover:bg-gray-50 cursor-pointer group" style={{ borderColor: 'var(--color-bg-border-our-drivers)' }}>
              <img src={driver.image} alt={driver.name} className="w-16 h-16 md:w-18 md:h-18 lg:w-20 lg:h-20 rounded-full object-cover mt-4 md:mt-5 lg:mt-6 mx-auto transition-transform duration-300 group-hover:scale-110 group-hover:shadow-md" />

              <div className="flex flex-col gap-1 px-4 md:px-5 lg:px-6 items-center">
                <h3 className="text-base md:text-lg lg:text-lg font-semibold text-secondary transition-colors duration-300 group-hover:text-primary">{driver.name}</h3>
                <p className="text-sm md:text-[15px] lg:text-[16px] font-normal text-secondary-light text-center transition-colors duration-300 group-hover:text-gray-600">Досвід роботи: {driver.experience}</p>

                <div className="flex gap-3 mb-4 md:mb-5 lg:mb-6">
                  <a
                    href={driver.socialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:bg-gray-100 rounded transition-all duration-300 p-1 hover:scale-110 hover:shadow-md"
                  >
                    <img src={instagramIcon} alt="Instagram" className="w-4 h-4 md:w-4.5 md:h-4.5 lg:w-5 lg:h-5 transition-transform duration-300 group-hover:scale-110" />
                  </a>

                  <a
                    href={driver.socialMedia.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:bg-gray-100 rounded transition-all duration-300 p-1 hover:scale-110 hover:shadow-md"
                  >
                    <img src={linkedinIcon} alt="LinkedIn" className="w-4 h-4 md:w-4.5 md:h-4.5 lg:w-5 lg:h-5 transition-transform duration-300 group-hover:scale-110" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <SpredLine className="mt-8 md:mt-12 lg:mt-18" />
    </section>
  )
}