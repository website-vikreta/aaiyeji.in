const items = [
  '19 · 06 · 2027',
  'Euridge Manor',
  'The Cotswolds',
  'Black tie with a touch of colour',
  'Dinner & dancing',
  'Save the date',
]

function Row() {
  return (
    <span className="marquee-row">
      {items.map((item) => (
        <span key={item} className="marquee-item">
          {item}
          <i aria-hidden="true">✦</i>
        </span>
      ))}
    </span>
  )
}

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <Row />
        <Row />
      </div>
    </div>
  )
}
