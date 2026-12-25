import { RESUME } from '../data/portfolio'
import { withBase } from '../data/site'

export default function ResumeLink({ className, children = 'Download resume', onClick }) {
  return (
    <a className={className} href={withBase(RESUME.path)} download={RESUME.filename} onClick={onClick}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 3v12" />
        <path d="m7 11 5 5 5-5" />
        <path d="M5 21h14" />
      </svg>
      {children}
    </a>
  )
}
