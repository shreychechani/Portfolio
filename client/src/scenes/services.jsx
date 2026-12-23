import Stage from './Stage'
import { ease, lerp, span, typed } from './time'

/* An agent handling an order message */
const ORDER = [
  ['Hi, can you send ', null], ['40 boxes', 1], [' of the ', null], ['500 g pack', 0],
  [' by ', null], ['12 January', 2], ['? With a ', null], ['GST bill', 3], [' please. Anita', null],
]
const FIELDS = [['Product', '500 g pack'], ['Quantity', '40 boxes'], ['Needed by', '12 January'], ['Bill', 'GST']]
const REPLY = 'Hi Anita, yes. 40 boxes of the 500 g pack will reach you by 12 January, with a GST bill.'

export function AgentScene() {
  return (
    <Stage
      label="An order message arrives, an agent picks out the details, drafts a reply, and a person approves it before it is sent."
      steps={[
        { at: 0, name: 'Arrives', note: 'A customer writes the way customers write.' },
        { at: 3, name: 'Read', note: 'The agent picks out the details and checks nothing is missing.' },
        { at: 8, name: 'Draft', note: 'It writes the reply and fills in the order.' },
        { at: 13, name: 'Approve', note: 'A person looks and presses one button. Nothing goes out before that.' },
      ]}
      length={18}
    >
      {(t) => {
        const pressed = t > 14.6
        return (
          <div className="ag">
            <div className="win ag-msg" style={{ opacity: ease(t, 0.3, 0.9), transform: `translateY(${lerp(18, 0, ease(t, 0.3, 0.9))}px)` }}>
              <p className="win-head">New WhatsApp message</p>
              <p>{ORDER.map(([text, f], n) => (f === null ? text : <mark key={n} className={t > 3.4 + f * 0.9 ? 'on' : ''}>{text}</mark>))}</p>
            </div>
            <dl className="ag-fields">
              {FIELDS.map(([k, v], n) => {
                const p = ease(t, 3.6 + n * 0.9, 4.2 + n * 0.9)
                return <div key={k} className="win"><dt>{k}</dt><dd style={{ opacity: p, transform: `translateX(${lerp(-14, 0, p)}px)` }}>{v}</dd></div>
              })}
            </dl>
            <div className="win ag-reply" style={{ opacity: 0.35 + 0.65 * span(t, 7.8, 8.2) }}>
              <p className="win-head">Reply</p>
              <p>{typed(REPLY, t, 8.4, 24)}{t > 8 && t < 12.6 && <b className="caret" />}</p>
            </div>
            <p className="ag-end">
              <span className={`ag-btn ${pressed ? 'on' : ''}`} style={{ opacity: 0.35 + 0.65 * span(t, 12.8, 13.3), transform: `scale(${1 - 0.07 * Math.max(0, 1 - Math.abs(t - 14.6) / 0.18)})` }}>
                {pressed ? 'Sent' : 'Approve and send'}
              </span>
              <span className="sample" style={{ opacity: span(t, 15, 15.4) }}>Order added to the sheet</span>
            </p>
          </div>
        )
      }}
    </Stage>
  )
}

/* An app tested as a stranger, then reported and fixed */
const PARTS = [
  // name, what the test finds, whether it is a problem, place in the report
  ['Customer list', 'Anyone can read it', true, 1],
  ['Login', 'Works as it should', false, 3],
  ['Payment key', 'Visible to every visitor', true, 0],
  ['Order history', 'Only the owner sees it', false, 4],
  ['Product prices', 'Anyone can change them', true, 2],
]

export function CheckScene() {
  return (
    <Stage
      label="Five parts of a sample app are tested as a stranger. Three are exposed. The report lists them worst first, then each is fixed and tested again."
      steps={[
        { at: 0, name: 'List', note: 'Every place your app shows or changes data.' },
        { at: 3, name: 'Test', note: 'I try each one as a stranger with no login.' },
        { at: 9, name: 'Report', note: 'You get the problems in plain words, worst first.' },
        { at: 13, name: 'Fix', note: 'If you want them fixed, I agree a price, fix them and test again.' },
      ]}
      length={18}
    >
      {(t) => {
        const sort = ease(t, 9.3, 10.4)
        return (
          <div className="ck">
            <div className="ck-rows">
              {PARTS.map(([name, result, bad, place], n) => {
                const start = 3.3 + n * 1.05
                const tested = t > start + 0.75
                const fixed = bad && t > 13.8 + place * 0.9
                const state = !tested ? '' : bad && !fixed ? 'bad' : 'good'
                return (
                  <div
                    key={name}
                    className={`win ck-row ${state}`}
                    style={{ top: `${lerp(n, place, sort) * 20}%`, opacity: ease(t, 0.3 + n * 0.35, 0.8 + n * 0.35) * (bad ? 1 : 1 - 0.5 * sort) }}
                  >
                    <strong>{name}</strong>
                    <span>{fixed ? 'Closed, and tested again' : tested ? result : t > start ? 'Trying without a login…' : ''}</span>
                    {tested && <i className={`tag ${state === 'bad' ? 'real' : 'good'}`}>{fixed ? 'Fixed' : bad ? 'Exposed' : 'Safe'}</i>}
                    {t > start && !tested && <b style={{ transform: `scaleX(${span(t, start, start + 0.75)})` }} />}
                  </div>
                )
              })}
            </div>
            <p className="sample">A sample app</p>
          </div>
        )
      }}
    </Stage>
  )
}

/* A small website going from boxes to live */
export function SiteScene() {
  return (
    <Stage
      label="A website planned as grey boxes, filled with words, given colour and type, then put live and shown on a phone."
      steps={[
        { at: 0, name: 'Plan', note: 'What each page has to do, before any design.' },
        { at: 3.5, name: 'Write', note: 'Plain words that say what you sell and how to buy it.' },
        { at: 8, name: 'Design', note: 'Your colours, your photos, easy to read.' },
        { at: 11.5, name: 'Live', note: 'On your own domain, and just as good on a phone.' },
      ]}
      length={16.5}
    >
      {(t) => {
        const look = ease(t, 8.2, 9.4)
        const phone = ease(t, 12.2, 13.6)
        const boxes = (n) => ({ opacity: ease(t, 0.3 + n * 0.45, 0.8 + n * 0.45) })
        const words = (text, from) => <span className="st-words">{typed(text, t, from, 22)}</span>
        return (
          <div className="st">
            <div className="st-page" style={{ width: `${lerp(100, 42, phone)}%`, minHeight: `${lerp(0, 23, phone)}rem`, '--look': look }}>
              <p className="st-url">
                <span>{t < 11.8 ? 'draft' : 'yourshop.in'}</span>
                <i className="tag good" style={{ opacity: span(t, 11.8, 12.1) }}>Live</i>
              </p>
              <div className="st-top" style={boxes(0)}>
                <strong className="st-box">{words('Fresh bread by 7 every morning', 3.7)}</strong>
                <span className="st-box st-cta">{words('Order today', 5.4)}</span>
              </div>
              <div className="st-row">
                {['Sourdough', 'Rusk', 'Cakes'].map((item, n) => (
                  <div key={item} style={boxes(n + 1)}>
                    <svg viewBox="0 0 90 60" preserveAspectRatio="xMidYMid slice">
                      <rect width="90" height="60" className="st-grey" />
                      <g style={{ opacity: look }}>
                        <rect width="90" height="60" className={`st-shot s${n}`} />
                        {n === 0 && <><ellipse cx="45" cy="34" rx="28" ry="17" className="st-food" /><path d="M31 27l6 14M42 23l6 20M54 24l5 15" className="st-cut" /></>}
                        {n === 1 && [0, 1, 2].map((k) => <rect key={k} x={20 + k * 18} y={18 + k * 3} width="13" height="28" rx="5" className="st-food" />)}
                        {n === 2 && <><path d="M22 46V28h46v18z" className="st-food" /><path d="M22 28h46v7q-6 6-11 0-6 6-12 0-6 6-12 0-6 6-11 0z" className="st-ice" /><path d="M45 28V17" className="st-cut" /></>}
                      </g>
                    </svg>
                    <span className="st-box">{words(item, 6 + n * 0.4)}</span>
                  </div>
                ))}
              </div>
              <div className="st-foot" style={boxes(4)}><span className="st-box">{words('Neem Street, open till 8', 7)}</span></div>
            </div>
            <p className="sample">A made-up bakery</p>
          </div>
        )
      }}
    </Stage>
  )
}
