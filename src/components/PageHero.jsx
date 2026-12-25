import Breadcrumbs from './Breadcrumbs'

export default function PageHero({ eyebrow, title, lead, crumbs }) {
  return (
    <div className="page-hero">
      <div className="wrap">
        {crumbs ? <Breadcrumbs items={crumbs} /> : null}
        {eyebrow ? <div className="sec-title">{eyebrow}</div> : null}
        <h1>{title}</h1>
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    </div>
  )
}
