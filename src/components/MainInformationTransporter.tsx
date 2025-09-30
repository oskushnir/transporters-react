import { BreadCrumbs } from "./BreadCrumbs"
import patternsImage from "../images/Patterns.png"
import { TransporterProfile } from "./TransporterProfile"

export const MainInformationTransporter = () => {
  return (
    <section
      className="col-span-4 md:col-span-6 lg:col-span-12 w-screen"
      style={{
        backgroundImage: `url(${patternsImage})`,
        backgroundColor: 'var(--color-bg-transporter-information)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 xl:px-0">
        <BreadCrumbs />
        <TransporterProfile />
      </div>
    </section>
  )
}