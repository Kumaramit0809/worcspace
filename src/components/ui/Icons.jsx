// Centralized SVG Icons 

export const LogoIcon = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="28" height="28" rx="7" fill="#4F46E5" />
    <path
      d="M8 14C8 10.686 10.686 8 14 8C15.657 8 17.157 8.672 18.243 9.757L14 14H20C20 17.314 17.314 20 14 20C10.686 20 8 17.314 8 14Z"
      fill="white"
    />
  </svg>
)

export const ChevronDownIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const SearchIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
    <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const BellIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10 2C7.239 2 5 4.239 5 7V11L3.5 13H16.5L15 11V7C15 4.239 12.761 2 10 2Z"
      stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
    />
    <path d="M8.5 14C8.5 14.828 9.172 15.5 10 15.5C10.828 15.5 11.5 14.828 11.5 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const AgentsIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M3 13.5C3 11.015 5.239 9 8 9C10.761 9 13 11.015 13 13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const AIModelsIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="5.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    <rect x="8.5" y="2" width="5.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    <rect x="2" y="8.5" width="5.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    <rect x="8.5" y="8.5" width="5.5" height="5.5" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

export const LibraryIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="4" height="12" rx="1" stroke="currentColor" strokeWidth="1.4" />
    <rect x="7" y="2" width="3" height="12" rx="1" stroke="currentColor" strokeWidth="1.4" />
    <path d="M11.5 2.5L14.5 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const PublishedIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M5.5 8L7 9.5L10.5 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const MachinesIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M5 8H11M8 6V10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const QueuesIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 4.5H14M2 8H14M2 11.5H10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const TriggersIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.5 2L5 9H8.5L6.5 14L12 7H8.5L9.5 2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
)

export const JobsIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2.5" y="4.5" width="11" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M5 4.5V3.5C5 2.948 5.448 2.5 6 2.5H10C10.552 2.5 11 2.948 11 3.5V4.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M5 8.5H11M5 11H9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const ExecutionsIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M6.5 5.5L11 8L6.5 10.5V5.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
)

export const VaultIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M8 10V13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const KnowledgeBaseIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 3.5C3 2.948 3.448 2.5 4 2.5H12C12.552 2.5 13 2.948 13 3.5V12.5C13 13.052 12.552 13.5 12 13.5H4C3.448 13.5 3 13.052 3 12.5V3.5Z" stroke="currentColor" strokeWidth="1.4" />
    <path d="M5.5 5.5H10.5M5.5 8H10.5M5.5 10.5H8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const KeyStoreIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="6" cy="7" r="3" stroke="currentColor" strokeWidth="1.4" />
    <path d="M8.5 9.5L13 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M11 11.5L12.5 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const TenantIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 13V7L8 3L14 7V13" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <rect x="6" y="9" width="4" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
)

export const IntegrationsIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="12" cy="4" r="2" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="8" cy="12" r="2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M6 4H10M5.2 5.5L8 10.5M10.8 5.5L8 10.5" stroke="currentColor" strokeWidth="1.3" />
  </svg>
)

export const PlusIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export const CloseIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

export const DotsMenuIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="3.5" r="1.2" fill="currentColor" />
    <circle cx="8" cy="8" r="1.2" fill="currentColor" />
    <circle cx="8" cy="12.5" r="1.2" fill="currentColor" />
  </svg>
)

export const ChartBarIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="8" width="3" height="6" rx="0.75" stroke="currentColor" strokeWidth="1.3" />
    <rect x="6.5" y="5" width="3" height="9" rx="0.75" stroke="currentColor" strokeWidth="1.3" />
    <rect x="11" y="2" width="3" height="12" rx="0.75" stroke="currentColor" strokeWidth="1.3" />
  </svg>
)

export const ChevronLeftIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ChevronRightIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ChevronsLeftIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 4L4 8L8 12M12 4L8 8L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ChevronsRightIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 12L12 8L8 4M4 12L8 8L4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
