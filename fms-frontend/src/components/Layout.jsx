import Sidebar from './Sidebar'

export default function Layout({ title, children }) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  })

  return (
    <div className="flex h-screen overflow-hidden bg-[#faf8f3]">
      <Sidebar />
      <div className="flex flex-col flex-1 ml-64 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center px-8 gap-4 flex-shrink-0">
          <h1 className="font-display text-xl font-semibold text-gray-900 flex-1">{title}</h1>
          <span className="text-sm text-gray-400">{today}</span>
        </header>
        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  )
}