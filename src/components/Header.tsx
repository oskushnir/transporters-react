import { Logo } from './Logo'
import Navigation from './Navigation'
import { AuthButtons } from './AuthButtons'
import { BurgerMenu } from './BurgerMenu'

export const Header = () => {
  return (
    <div
      className="col-span-4 md:col-span-6 lg:col-span-12 flex items-center justify-between sticky top-0 z-50 w-screen"
      style={{
        backgroundColor: 'var(--color-background)',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 xl:px-0 w-full flex items-center justify-between">
        <div className="flex-shrink-0">
          <Logo />
        </div>

        <div className="hidden lg:flex items-center gap-12">
          <Navigation />
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <AuthButtons />
        </div>

        <BurgerMenu />
      </div>
    </div>
  )
}