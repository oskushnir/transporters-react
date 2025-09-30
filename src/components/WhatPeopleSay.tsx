import { useState } from "react"
import patternsImage from "../images/second_pattern.png"
import cornerPattern from "../images/Pattern.png"
import benAvatar from "../images/response_avatar_first.png"
import craigAvatar from "../images/response_avatar_second.png"

const testimonials = [
  {
    id: 1,
    name: "Ben Yardley",
    route: "Київ - Кишинів",
    date: "1 May 2023",
    avatar: benAvatar,
    rating: 5,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  },
  {
    id: 2,
    name: "Craig Martin",
    route: "Львів - Париж",
    date: "1 May 2023",
    avatar: craigAvatar,
    rating: 5,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor."
  }
]

export const WhatPeopleSay = () => {
  const [activeDot, setActiveDot] = useState(0)
  return (
    <section
      className="col-span-4 md:col-span-6 lg:col-span-12 pt-8 md:pt-12 lg:pt-16 w-screen relative"
      style={{
        backgroundImage: `url(${patternsImage})`,
        backgroundColor: 'var(--color-bg-transporter-information)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
      }}>

      <div
        className="absolute top-0 right-0 w-1/3 h-full bg-cover bg-no-repeat bg-right-top opacity-80"
        style={{
          backgroundImage: `url(${cornerPattern})`,
          backgroundSize: 'cover',
        }}
      ></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 xl:px-0 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          <div className="flex flex-col gap-10 lg:w-1/2">
            <div className="flex flex-col gap-2.5">
              <h1 className="section-title flex items-center gap-2">Що <span className="text-accent">кажуть люди?</span></h1>

              <p className="text-regular text-[16px] font-normal">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            </div>

            <button className="btn-register rounded-[6px] w-fit">Залишити відгук</button>
          </div>

          <div className="flex flex-col gap-6 lg:w-1/2">
            <div className="flex flex-col lg:flex-row gap-6">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-white rounded-lg p-6 shadow-lg flex-1 flex flex-col">
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-bold" style={{ color: 'var(--color-breadcrumbs-text-active)' }}>{testimonial.name}</h3>
                      <p className="text-primary text-sm font-medium">{testimonial.route}</p>
                      <p className="text-secondary-light text-xs">{testimonial.date}</p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--color-breadcrumbs-text-active)' }}>
                    {testimonial.text}
                  </p>

                  <div className="flex items-center gap-1 mt-auto">
                    {[...Array(testimonial.rating)].map((_, index) => (
                      <svg key={index} className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center items-center gap-3 mt-6 mb-11">
              {[...Array(9)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveDot(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 hover:scale-125 cursor-pointer p-1.5 ${index === activeDot
                    ? 'bg-primary'
                    : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
