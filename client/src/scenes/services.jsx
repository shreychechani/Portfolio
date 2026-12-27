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
            <div className="win ag-msg">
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

/* A shop's week, one job per sticky note, sorted into who should do it */
const PILES = ['AI can do it', 'A sheet will do', 'Keep a person']
const JOBS = [
  // job, hours a week, pile, place in the pile
  ['Same five questions', 14, 0, 0],
  ['Custom designs', 6, 2, 0],
  ['Copying orders', 6, 0, 1],
  ['Late payments', 2, 1, 0],
  ['Unhappy buyers', 3, 2, 1],
  ['Counting stock', 3, 1, 1],
]

export function PlanScene() {
  return (
    <Stage
      label="Six jobs from a sample shop are written on sticky notes, sorted into AI, a simple sheet, or a person, and turned into a short plan."
      steps={[
        { at: 0, name: 'Listen', note: 'You tell me how the week goes. Every job gets a note, with the hours it takes.' },
        { at: 4, name: 'Sort', note: 'AI isn’t the answer to everything, so each job goes where it fits best.' },
        { at: 10, name: 'Plan', note: 'You get a short plan: what to do first, what it costs and what to leave alone.' },
      ]}
      length={16}
    >
      {(t) => {
        const plan = ease(t, 10.2, 11)
        return (
          <div className="pl">
            <div className="pl-heads">
              {PILES.map((name, n) => <strong key={name} style={{ opacity: ease(t, 4 + n * 0.25, 4.5 + n * 0.25) }}>{name}</strong>)}
            </div>
            <div className="pl-board">
              {JOBS.map(([job, hours, pile, place], n) => {
                const come = ease(t, 0.2 + n * 0.5, 0.7 + n * 0.5)
                const move = ease(t, 4.6 + n * 0.8, 5.3 + n * 0.8)
                const lift = Math.sin(move * Math.PI)
                return (
                  <p
                    key={job}
                    style={{
                      left: `${lerp(n % 3, pile, move) * 33.33}%`, top: `${lerp(n < 3 ? 0 : 1, place, move) * 50}%`, zIndex: lift > 0 ? 2 : 1,
                      opacity: come, transform: `rotate(${((n * 37) % 7) - 3}deg) scale(${1.25 - come * 0.25 + lift * 0.1})`,
                    }}
                  >
                    <span>{job}<small>{hours} hours</small></span>
                  </p>
                )
              })}
              <div className="pl-page" style={{ opacity: plan, transform: `translateY(${lerp(40, 0, plan)}%) rotate(-1.2deg)` }}>
                <strong>Your plan</strong>
                {['1. Let AI answer the same five questions', '2. Let AI copy orders into your sheet', '3. Send payment reminders. No AI needed'].map((line, n) => <span key={line}>{typed(line, t, 11 + n * 1, 48)}</span>)}
              </div>
            </div>
            <p className="sample">A made-up shop</p>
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
        { at: 3, name: 'Test', note: 'On a private copy, I try each one as a stranger with no login.' },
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
