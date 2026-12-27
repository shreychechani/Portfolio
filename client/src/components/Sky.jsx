// Night sky behind the hero in the dark theme: left and top in %, size in px
const STARS = [
  [4, 1, 2], [13, 9, 3], [22, 1, 2], [31, 8.7, 2], [38, 1.2, 3], [46, 9, 2], [55, 1, 2], [61, 8.6, 3], [69, 1.3, 2], [75, 9, 2],
  [81, 1, 3], [97, 9, 2], [2, 22, 2], [98.5, 20, 3], [1.5, 38, 3], [98, 43, 2], [1, 58, 2], [98.5, 63, 3], [2, 78, 3], [97.5, 82, 2],
  [54, 24, 2], [52.5, 47, 3], [46, 70, 2], [28, 95, 3], [62, 96, 2], [85, 94, 3], [9, 97, 2],
]

// What the lamp lights: its beam when it is on, stars when it is off (Lamp.jsx moves the beam)
export default function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="beam" id="lamp-beam" />
      {STARS.map(([x, y, size], i) => (
        <i key={i} style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, '--i': i }} />
      ))}
      <b />
    </div>
  )
}
