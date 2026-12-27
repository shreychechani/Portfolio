import { calm, setPaused, usePaused } from './loop'

export default function Pause() {
  const paused = usePaused()
  if (calm()) return null
  return (
    <button className="pause" type="button" onClick={() => setPaused(!paused)}>
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d={paused ? 'M4 2l10 6-10 6z' : 'M3 2h4v12H3zM9 2h4v12H9z'} /></svg>
      {paused ? 'Play' : 'Pause'}
    </button>
  )
}
