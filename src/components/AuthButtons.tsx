export const AuthButtons = () => {
  return (
    <div className="flex items-center gap-4">
      <button className="text-primary font-bold text-[16px] cursor-pointer px-6 py-3">Створити профіль</button>

      <div className="w-px h-12 mx-4" style={{ backgroundColor: 'rgba(214, 221, 235, 1)' }}></div>

      <button className="btn-register">Увійти</button>
    </div>
  )
}