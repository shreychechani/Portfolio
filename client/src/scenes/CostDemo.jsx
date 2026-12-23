import { useState } from 'react'

const money = (n) => `$${Math.round(n).toLocaleString('en-US')}`

export default function CostDemo() {
  const [bill, setBill] = useState(2000)
  const [share, setShare] = useState(60)
  const [times, setTimes] = useState(5)
  const moved = bill * (share / 100)
  const stays = bill - moved
  const after = stays + moved / times

  return (
    <div className="cost">
      <div className="cost-out">
        <p aria-live="polite"><strong>{money(bill - after)}</strong> saved each month, in this example</p>
        <div className="cost-bar"><span>Now</span><i style={{ width: '100%' }} /><b>{money(bill)}</b></div>
        <div className="cost-bar">
          <span>After</span>
          <div><i style={{ width: `${(stays / bill) * 100}%` }} /><i className="cheap" style={{ width: `${(moved / times / bill) * 100}%` }} /></div>
          <b>{money(after)}</b>
        </div>
      </div>
      <div className="cost-in">
        <label>
          <span>Your AI bill each month</span><output>{money(bill)}</output>
          <input type="range" min="100" max="10000" step="100" value={bill} onChange={(e) => setBill(+e.target.value)} />
        </label>
        <label>
          <span>Work a cheaper model can do</span><output>{share}%</output>
          <input type="range" min="0" max="100" step="5" value={share} onChange={(e) => setShare(+e.target.value)} />
        </label>
        <label>
          <span>How much cheaper it is</span><output>{times} times</output>
          <input type="range" min="2" max="20" value={times} onChange={(e) => setTimes(+e.target.value)} />
        </label>
      </div>
      <p className="sample">Move the sliders to try your numbers. This is simple arithmetic, not a promise: the check finds out how much work can really move.</p>
    </div>
  )
}
