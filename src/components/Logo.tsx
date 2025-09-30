import logo from '../icons/logo.svg'

export const Logo = () => {
  return (
    <div className="w-[160px] h-[48px] my-4">
      <img src={logo} alt="company_logo" className="w-full h-full" />
    </div>
  )
}