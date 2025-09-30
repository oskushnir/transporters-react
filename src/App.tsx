import { Header } from './components/Header'
import { MainInformationTransporter } from './components/MainInformationTransporter'
import { TransporterDetails } from './components/TransporterDetails'
import { OurDrivers } from './components/OurDrivers'
import { Service } from './components/Service'
import { WhatPeopleSay } from './components/WhatPeopleSay'
import { Footer } from './components/Footer'

function App() {
  return (
    <main className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-x-8 max-w-7xl mx-auto px-6 md:px-8 xl:px-0">
      <Header />

      <MainInformationTransporter />

      <TransporterDetails />

      <OurDrivers />

      <Service />

      <WhatPeopleSay />

      <Footer />
    </main>
  )
}

export default App
