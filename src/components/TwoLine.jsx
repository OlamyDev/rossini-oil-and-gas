export default function TwoLine({ first, second }) {
  return (
    <>
      {first}{' '}
      <span className="lg:block">{second}</span>
    </>
  )
}
