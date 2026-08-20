import { useNavigate } from 'react-router-dom'

interface TopBarProps {
  title: string
  showBack?: boolean
  rightElement?: React.ReactNode
  transparent?: boolean
}

export default function TopBar({ title, showBack, rightElement, transparent }: TopBarProps) {
  const navigate = useNavigate()

  return (
    <header
      className={`sticky top-0 z-30 flex items-center justify-between px-4 md:px-8 py-3.5 md:py-4 transition-all duration-300 ${
        transparent
          ? 'bg-transparent'
          : 'glass-card-solid md:bg-[#edf2f7] md:border-b-2 md:border-[#1a2536] md:rounded-none rounded-b-2xl'
      }`}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0 max-w-7xl mx-auto w-full justify-between">
        <div className="flex items-center gap-3 min-w-0">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#edf2f7] md:bg-[#edf2f7] md:text-[#2b6cb0] text-[#2b6cb0] flex-shrink-0 hover:bg-[#e2e8f0] transition-all press-effect border-2 border-[#1a2536] shadow-[1px_1px_0px_#1a2536]"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <h1 className={`font-extrabold text-lg md:text-xl truncate ${transparent ? 'text-white' : 'text-[#1a2536] md:text-[#1a2536]'}`}>
            {title}
          </h1>
        </div>
        {rightElement && <div className="flex-shrink-0 ml-2">{rightElement}</div>}
      </div>
    </header>
  )
}
