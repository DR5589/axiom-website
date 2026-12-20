import { useState } from 'react'
import { Link } from './router.jsx'
import { ROUTE, LANES, MAKERS, AGENCY_MARKS, CUSTOMERS, BUYING, COMPANY, CERTS, FAQ, NAICS } from './content.js'

function PageHead({ title, lede, home, children }) {
  return (
    <header className={home ? 'page-head page-head-home' : 'page-head'}>
      <div className="wrap">
        <h1>{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children}
      </div>
    </header>
  )
}

function OrderRoute() {
  return (
    <ol className="route">
      {ROUTE.map((step) => (
        <li key={step.title} className={step.maker ? 'route-step is-maker' : 'route-step'}>
          <span className="route-who">{step.who}</span>
          <span className="route-node" aria-hidden="true"></span>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </li>
      ))}
    </ol>
  )
}

function DataTable({ rows }) {
  return (
    <dl className="data">
      {rows.map(([k, v]) => (
        <div key={k} className="data-row">
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function MakerWall() {
  return (
    <ul className="makers">
      {MAKERS.map((m) => (
        <li key={m.name} className="maker">
          <div className="maker-mark">
            {m.src && m.color && <img src={m.src} alt="" className="maker-img" />}
            {m.src && !m.color && (
              <span
                className={m.wide ? 'maker-mask is-wide' : m.tall ? 'maker-mask is-tall' : 'maker-mask'}
                style={{ WebkitMaskImage: `url(${m.src})`, maskImage: `url(${m.src})` }}
                aria-hidden="true"
              ></span>
            )}
            {(!m.src || m.color) && <span className="maker-word">{m.name}</span>}
          </div>
          <p>
            {m.src && !m.color && <span className="sr-only">{m.name}: </span>}
            {m.blurb}
          </p>
        </li>
      ))}
    </ul>
  )
}

function CustomerList() {
  return (
    <>
    <ul className="agency-marks">
      {AGENCY_MARKS.map((m) => (
        <li key={m.name}>
          <img src={m.src} alt={m.name} className={m.wide ? 'is-wide' : undefined} loading="lazy" />
        </li>
      ))}
    </ul>
    <div className="customers">
      {CUSTOMERS.map(([level, names]) => (
        <div key={level} className="customers-group">
          <h3>{level}</h3>
          <ul>
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <p className="marks-note">
      Agency seals and marks identify our customers. They do not imply endorsement by any agency.
    </p>
    </>
  )
}

function Closing({ title, body, to, label }) {
  return (
    <section className="band band-shade">
      <div className="wrap closing">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <Link to={to} className="btn">{label}</Link>
      </div>
    </section>
  )
}

export function Home() {
  return (
    <>
      <PageHead
        home
        title="We put manufacturers’ products on government contracts."
        lede="Axiom Group is a service-disabled veteran-owned distributor in Chicago. We bid manufacturers’ products into federal, state, and local contracts, hold the contract and its compliance, and have the manufacturer ship straight to the agency."
      >
        <div className="head-actions">
          <Link to="/suppliers" className="btn btn-light">How suppliers work with us</Link>
          <Link to="/buyers" className="head-link">What agencies can buy from us</Link>
        </div>
      </PageHead>

      <section className="band">
        <div className="wrap">
          <div className="band-intro">
            <h2>How one government order runs</h2>
            <p>Five steps from posting to payment. The manufacturer does one of them.</p>
          </div>
          <OrderRoute />
        </div>
      </section>

      <section className="band band-rule">
        <div className="wrap doors">
          <div className="door">
            <h2>If you make or distribute products</h2>
            <p>
              We open a government channel for your catalog without adding to your staff. You quote us dealer
              pricing and ship when we send a purchase order.
            </p>
            <Link to="/suppliers" className="text-link">How suppliers work with us</Link>
          </div>
          <div className="door">
            <h2>If you buy for a government agency</h2>
            <p>
              We are eligible for SDVOSB and small business set-asides, source through authorized channels,
              and accept the government purchase card.
            </p>
            <Link to="/buyers" className="text-link">What agencies can buy from us</Link>
          </div>
        </div>
      </section>

      <section className="band band-shade">
        <div className="wrap">
          <div className="band-intro">
            <h2>Agencies that have awarded us contracts</h2>
          </div>
          <CustomerList />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="band-intro">
            <h2>What we supply</h2>
            <p>Six lanes, each sourced through the manufacturer or its authorized distribution.</p>
          </div>
          <MakerWall />
          <p className="after-link">
            <Link to="/capabilities" className="text-link">See every lane and NAICS code</Link>
          </p>
        </div>
      </section>

      <Closing
        title="Tell us what you make or what you need."
        body="Suppliers, contracting officers, and prime contractors all reach us the same way. We reply within two business days."
        to="/contact"
        label="Contact Axiom Group"
      />
    </>
  )
}

export function Suppliers() {
  return (
    <>
      <PageHead
        title="A government sales channel you don’t have to staff."
        lede="If you make or distribute products, Axiom sells them into federal, state, and local contracts. We find the bids, write them, and carry the compliance. You ship the product."
      />

      <section className="band">
        <div className="wrap">
          <div className="band-intro">
            <h2>Of the five steps in a government order, you do one</h2>
            <p>The step marked in red is yours. Everything else is on us.</p>
          </div>
          <OrderRoute />
        </div>
      </section>

      <section className="band band-shade">
        <div className="wrap split">
          <h2>Why this is new revenue</h2>
          <div className="prose">
            <p>
              Axiom is certified by the SBA as a Service-Disabled Veteran-Owned Small Business. That lets us
              compete for set-aside contracts that manufacturers and large distributors are not eligible to
              win. When we win one with your product, it is a sale your existing channel could not have made.
            </p>
            <p>
              We write every bid ourselves. You never fill in a government form, and the end customer
              relationship, the compliance paperwork, and any bid protest stay with us.
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <h2>Questions suppliers ask</h2>
          <dl className="faq">
            {FAQ.map(([q, a]) => (
              <div key={q} className="faq-row">
                <dt>{q}</dt>
                <dd>{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Closing
        title="Send us your line card."
        body="Tell us what you make and where it sells today. We reply within two business days."
        to="/contact?from=supplier"
        label="Contact Axiom Group"
      />
    </>
  )
}

export function Buyers() {
  return (
    <>
      <PageHead
        title="One SDVOSB vendor for IT, security, filtration, safety, and medical buys."
        lede="Axiom Group is certified through SBA VetCert and registered in SAM. We quote brand-name and approved-equal items through authorized channels and deliver FOB destination."
      />

      <section className="band">
        <div className="wrap split">
          <h2>Buying from us</h2>
          <DataTable rows={BUYING} />
        </div>
      </section>

      <section className="band band-shade">
        <div className="wrap">
          <div className="band-intro">
            <h2>Agencies that have awarded us contracts</h2>
          </div>
          <CustomerList />
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <h2>Company data</h2>
          <DataTable rows={COMPANY} />
        </div>
      </section>

      <section className="band band-rule">
        <div className="wrap split">
          <h2>Certifications and authorizations</h2>
          <DataTable rows={CERTS} />
        </div>
      </section>

      <Closing
        title="Request a capability statement."
        body="Tell us the requirement or the NAICS code you are researching and we will send the statement that fits it."
        to="/contact?from=buyer"
        label="Request the statement"
      />
    </>
  )
}

export function Capabilities() {
  return (
    <>
      <PageHead
        title="What we supply."
        lede="Six product and service lanes for federal, state, and local buyers. Each one is sourced through the manufacturer or its authorized distribution."
      />

      <section className="band">
        <div className="wrap">
          <div className="lanes">
            {LANES.map((lane) => (
              <article key={lane.title} className="lane">
                <h2>{lane.title}</h2>
                <p>{lane.body}</p>
                <p className="lane-makers">{lane.makers}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-shade">
        <div className="wrap">
          <div className="band-intro">
            <h2>Manufacturers</h2>
          </div>
          <MakerWall />
        </div>
      </section>

      <section className="band">
        <div className="wrap split">
          <h2>Certifications and authorizations</h2>
          <DataTable rows={CERTS} />
        </div>
      </section>

      <section className="band band-rule">
        <div className="wrap">
          <div className="band-intro">
            <h2>NAICS codes</h2>
          </div>
          {Object.entries(NAICS).map(([group, codes]) => (
            <div key={group} className="naics">
              <h3>{group}</h3>
              <ul>
                {codes.map(([code, name]) => (
                  <li key={code}>
                    <span className="naics-code">{code}</span> {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Closing
        title="Need something that isn’t listed?"
        body="We source brand-name and approved-equal items outside these lanes when a requirement calls for it."
        to="/contact"
        label="Contact Axiom Group"
      />
    </>
  )
}

const FROM = { supplier: 'Manufacturer or supplier', buyer: 'Government buyer' }

export function Contact({ search }) {
  const from = new URLSearchParams(search || '').get('from')
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    inquiryType: FROM[from] || '',
    message: '',
  })
  const [status, setStatus] = useState('idle')

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const response = await fetch('https://formspree.io/f/mzddveoy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(response.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHead
        title="Contact Axiom Group."
        lede="Tell us what you make or what you need. We reply within two business days."
      />

      <section className="band">
        <div className="wrap split">
          <div className="contact-side">
            <h2>Axiom Group, Inc.</h2>
            <p>Chicago, Illinois</p>
            <p>
              For a capability statement, choose “Government buyer” and name the requirement or NAICS code
              in your message.
            </p>
          </div>

          {status === 'sent' ? (
            <div className="notice" role="status">
              <h2>Message sent.</h2>
              <p>We reply within two business days, to the email address you gave.</p>
            </div>
          ) : (
            <form className="form" onSubmit={onSubmit}>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required autoComplete="name" value={form.name} onChange={onChange} />

              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} />

              <label htmlFor="organization">Organization</label>
              <input id="organization" name="organization" type="text" autoComplete="organization" value={form.organization} onChange={onChange} />

              <label htmlFor="inquiryType">You are a</label>
              <select id="inquiryType" name="inquiryType" required value={form.inquiryType} onChange={onChange}>
                <option value="" disabled>Select one</option>
                <option value="Government buyer">Government buyer or contracting officer</option>
                <option value="Manufacturer or supplier">Manufacturer or supplier</option>
                <option value="Prime contractor">Prime contractor</option>
                <option value="Other">Other</option>
              </select>

              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={6} required value={form.message} onChange={onChange}></textarea>

              {status === 'error' && (
                <p className="form-error" role="alert">
                  The message did not send. Check your connection and send it again.
                </p>
              )}

              <button type="submit" className="btn" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <>
      <PageHead title="That page does not exist." lede="The address may be mistyped, or the page may have moved when the site was reorganized." />
      <section className="band">
        <div className="wrap">
          <Link to="/" className="btn">Go to the home page</Link>
        </div>
      </section>
    </>
  )
}
