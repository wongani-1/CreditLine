import { NavLink } from 'react-router-dom'
import {
  FiCreditCard,
  FiHome,
  FiLogOut,
  FiSettings,
  FiSmartphone,
  FiUsers,
  FiX,
} from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'

function getUserDisplayName(user) {
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ').trim()
  return fullName || 'User'
}

const menuSections = [
  {
    title: 'Operations',
    items: [
      { label: 'Dashboard', icon: FiHome, to: '/dashboard' },
      { label: 'Transactions', icon: FiCreditCard, to: '/transactions' },
      { label: 'Devices', icon: FiSmartphone, to: '/devices' },
      { label: 'Customers', icon: FiUsers, to: '/customers' },
    ],
  },
  {
    title: 'Management',
    items: [
      {
        label: 'Settings',
        icon: FiSettings,
        to: '/settings',
        children: [
          { label: 'Change Password', to: '/settings?tab=password' },
          { label: 'Manage Users', to: '/settings?tab=users' },
        ],
      },
    ],
  },
]

function DesktopNav() {
  const { currentUser, logout } = useAuth()

  return (
    <aside className="sidebar fixed left-0 top-0 z-40 hidden h-screen w-[250px] flex-col border-r border-white/10 bg-slate-900/70 text-slate-100 backdrop-blur-xl md:flex">
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-4">
        <img
          src="/assets/CreditLine%20Logo.webp"
          alt="CreditLine"
          className="h-10 w-10 rounded-xl object-cover"
        />
        <span className="whitespace-nowrap text-base font-semibold">
          CreditLine
        </span>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-2 py-4">
        {menuSections.map((section) => (
          <div key={section.title}>
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
              {section.title}
            </p>

            <div className="space-y-1.5">
              {section.items.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label}>
                    <NavLink
                      to={item.to}
                      title={item.label}
                      className={({ isActive }) =>
                        `mx-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
                          isActive
                            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-[0_4px_12px_rgba(0,0,0,0.2)]'
                            : 'text-slate-200 hover:translate-x-1 hover:bg-white/10 hover:text-white'
                        }`
                      }
                    >
                      <Icon size={18} className="shrink-0" />
                      <span className="whitespace-nowrap">
                        {item.label}
                      </span>
                    </NavLink>

                    {item.children ? (
                      <div className="ml-10 mt-1 space-y-1 pr-2">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.label}
                            to={child.to}
                            className="block rounded-md px-2 py-1.5 text-xs text-slate-300 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-white"
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-auto border-t border-white/10 p-3">
        <div className="mx-1 flex items-center justify-between gap-4 rounded-xl bg-white/5 px-3 py-3">
          <img
            src="/assets/profile.jpg"
            alt="profile"
            onError={(event) => {
              event.currentTarget.src = '/assets/CreditLine%20Logo.webp'
            }}
            className="h-10 w-10 shrink-0 rounded-xl object-cover"
          />

          <div className="min-w-0 flex-1 overflow-hidden text-right">
            <p className="truncate text-sm font-medium text-white">{getUserDisplayName(currentUser)}</p>
            <button
              type="button"
              onClick={logout}
              className="mt-1 inline-flex items-center justify-end gap-1 text-xs text-cyan-300 hover:text-cyan-200"
            >
              <FiLogOut size={12} /> Logout
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}

function MobileNav({ isOpen, onClose }) {
  const { currentUser, logout } = useAuth()

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-slate-950/45 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
      >
        <aside
          className={`flex h-full w-[84%] max-w-[290px] flex-col border-r border-white/10 bg-slate-900/90 p-4 text-slate-100 backdrop-blur-xl transition-transform duration-300 ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="/assets/CreditLine%20Logo.webp"
                alt="CreditLine"
                className="h-10 w-10 rounded-xl object-cover"
              />
              <p className="text-sm font-semibold">CreditLine</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-white/20 p-1.5 text-slate-200"
              aria-label="Close sidebar"
            >
              <FiX size={16} />
            </button>
          </div>

          <nav className="min-h-0 flex-1 space-y-4 overflow-y-auto pb-4">
            {menuSections.map((section) => (
              <div key={section.title}>
                <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  {section.title}
                </p>
                <div className="space-y-1.5">
                  {section.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <div key={item.label}>
                        <NavLink
                          to={item.to}
                          onClick={onClose}
                          className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
                              isActive
                                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-[0_4px_12px_rgba(0,0,0,0.2)]'
                                : 'text-slate-200 hover:bg-white/10 hover:text-white'
                            }`
                          }
                        >
                          <Icon size={18} />
                          <span>{item.label}</span>
                        </NavLink>

                        {item.children ? (
                          <div className="ml-9 mt-1 space-y-1">
                            {item.children.map((child) => (
                              <NavLink
                                key={child.label}
                                to={child.to}
                                onClick={onClose}
                                className="block rounded-md px-2 py-1.5 text-xs text-slate-300 transition-all duration-200 hover:bg-white/10 hover:text-white"
                              >
                                {child.label}
                              </NavLink>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className="mt-auto rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center justify-between gap-4">
              <img
                src="/assets/profile.jpg"
                alt="profile"
                onError={(event) => {
                  event.currentTarget.src = '/assets/CreditLine%20Logo.webp'
                }}
                className="h-10 w-10 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1 text-right">
                <p className="truncate text-sm font-medium text-white">{getUserDisplayName(currentUser)}</p>
                <button
                  type="button"
                  onClick={logout}
                  className="mt-1 inline-flex items-center justify-end gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs text-slate-100 hover:bg-white/10"
                >
                  <FiLogOut size={13} /> Logout
                </button>
              </div>
            </div>
            <p className="mt-2 text-right text-xs uppercase tracking-[0.1em] text-slate-400">
              Signed in as {getUserDisplayName(currentUser)}
            </p>
          </div>
        </aside>
      </div>
    </>
  )
}

export default function Sidebar({ isMobileOpen, onMobileClose }) {
  return (
    <>
      <DesktopNav />
      <MobileNav isOpen={isMobileOpen} onClose={onMobileClose} />
    </>
  )
}
