import { PROFILE } from '../data'
import { GitHubIcon, LinkedInIcon } from './Icons'
const hint = 'Add your link in src/data.js'
export default function SocialLinks() {
  const items = [['LinkedIn', PROFILE.linkedin, <LinkedInIcon />], ['GitHub', PROFILE.github, <GitHubIcon />]]
  return (
    <div className="socials">
      {items.map(([label, url, icon]) => (
        <a key={label} className="icon-btn" aria-label={label} title={url ? label : hint}
           href={url || '#contact'} target={url ? '_blank' : undefined} rel="noreferrer">{icon}</a>
      ))}
    </div>
  )
}
