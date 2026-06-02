
const BarStat = ({ statValue = 0, max = 200 }) => {
  const value = Number(statValue) || 0
  const clamped = Math.max(0, Math.min(value, max))
  const percent = Math.round((clamped / max) * 100)

  return (
    <div className="w-full h-3 bg-green-100 rounded overflow-hidden">
      <div
        className="h-full bg-red-500 rounded"
        style={{ width: `${percent}%` }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={max}
      />
    </div>
  )
}

export default BarStat
