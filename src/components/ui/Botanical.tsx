export function Botanical({ className = '' }: { className?: string }) {
  const flowers = [[22,43,7], [54,21,7], [78,48,6], [34,68,5], [90,29,4], [16,77,4], [63,59,4]]
  return (
    <svg aria-hidden="true" viewBox="0 0 110 150" className={className} fill="none" stroke="currentColor" strokeWidth=".8">
      <path d="M62 145Q46 94 22 43m40 102Q61 83 54 21m8 124Q72 106 78 48m-16 97Q46 97 34 68m28 77Q75 88 90 29M62 145Q43 118 16 77m46 68q-5-48 1-86"/>
      <path d="M49 111q-25-5-31-20 17 3 31 20Zm-8-21q-18-5-23-17 15 4 23 17Zm14 33q-2-20-15-24 1 13 15 24Zm5-27q-14-12-12-28 10 6 12 28Zm0-9q11-12 8-26-9 9-8 26Zm7 36q17-8 20-22-15 4-20 22Zm7-26q14-6 19-19-11 3-19 19Zm7-24q14-6 17-17-10 4-17 17ZM53 58q-13-7-14-20 11 4 14 20Z" fill="currentColor" fillOpacity=".12"/>
      {flowers.map(([x, y, r]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map(angle => (
            <ellipse key={angle} cx="0" cy={-r * .76} rx={r * .43} ry={r * .67} transform={`rotate(${angle})`} fill="currentColor" fillOpacity=".12"/>
          ))}
          <circle r={r * .26} fill="currentColor"/>
        </g>
      ))}
    </svg>
  )
}