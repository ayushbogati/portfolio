import Reveal from './Reveal'

export default function SectionHeading({ id, title, lead }) {
  return (
    <Reveal className="mb-10 sm:mb-14">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {lead && <p className="section-lead">{lead}</p>}
    </Reveal>
  )
}
