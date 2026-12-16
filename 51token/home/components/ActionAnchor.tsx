import type { ActionLink } from '@/types/site'

export function ActionAnchor({ action, className }: { action: ActionLink; className?: string }) {
  if ('login' in action) {
    return <button type="button" className={className} data-service-login>{action.label}</button>
  }

  return (
    <a className={className} href={action.href} target={action.external ? '_blank' : undefined} rel={action.external ? 'noreferrer' : undefined}>
      {action.label}
    </a>
  )
}
