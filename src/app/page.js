import Image from "next/image";
import styles from "./page.module.css";

const wards = [
  { name: "Kitisuru", number: "01", detail: "A part of the five-ward constituency-wide campaign scope." },
  { name: "Parklands / Highridge", number: "02", detail: "Included in the shared Westlands vote goal." },
  { name: "Karura", number: "03", detail: "One of the five wards represented in the campaign target." },
  { name: "Kangemi", number: "04", detail: "Part of the constituency-wide conversation ahead of 2027." },
  { name: "Mountain View", number: "05", detail: "Included in the five-ward Westlands campaign scope." },
];

const faqs = [
  {
    question: "What does “Mr. 50K” mean?",
    answer: "50K refers to a goal of 50,000 votes across the five wards of Westlands Constituency. It is a vote target, not a fundraising target.",
  },
  {
    question: "Which areas are included?",
    answer: "The five wards named in this campaign are Kitisuru, Parklands / Highridge, Karura, Kangemi and Mountain View.",
  },
  {
    question: "Which election is the campaign looking towards?",
    answer: "The campaign is looking towards the 2027 General Election and the Westlands parliamentary seat.",
  },
  {
    question: "Which political party is associated with the campaign?",
    answer: "The campaign identifies with the Wiper Patriotic Front (WPF). This website does not claim an official nomination or endorsement beyond the information confirmed for publication.",
  },
  {
    question: "Where can I find confirmed announcements?",
    answer: "Confirmed public campaign announcements and updates will be added to this website as information becomes available. No public event schedule or official contact channel has been confirmed here yet.",
  },
  {
    question: "Is 50K a target for each ward?",
    answer: "The stated goal is 50,000 votes across the five wards together. No separate ward-by-ward vote allocation has been announced on this website.",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.container + " " + styles.headerInner}>
          <a className={styles.brand} href="#top" aria-label="Jesse Munene campaign home">
            <span className={styles.brandMark} aria-hidden="true">JM</span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>Jesse Munene</span>
              <span className={styles.brandSub}>Westlands · 2027</span>
            </span>
          </a>
          <nav className={styles.nav} aria-label="Main navigation">
            <a href="#campaign">Campaign</a>
            <a href="#50k">The 50K goal</a>
            <a href="#wards">Five wards</a>
            <a href="#party">Party</a>
            <a href="#faq">FAQs</a>
            <a href="#updates">Updates</a>
            <a className={styles.navCta} href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={styles.container + " " + styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}><span className={styles.kickerDot} />Wiper Patriotic Front · Westlands</p>
              <h1>50,000 votes.<span> Five wards.</span> One Westlands.</h1>
              <p className={styles.heroLead}>
                Jesse Munene — Mr. 50K — has set a constituency-wide goal of
                50,000 votes across the five wards of Westlands ahead of the
                2027 parliamentary election.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.buttonPrimary} href="#campaign">Explore the campaign</a>
                <a className={styles.buttonSecondary} href="#wards">View the five wards</a>
              </div>
              <p className={styles.heroNote}>
                “Please give me 50,000 votes in 5 wards to win the Westlands MP seat 2027.”
              </p>
            </div>
            <div className={styles.portraitPanel}>
              <div className={styles.portraitFrame}>
                <Image className={styles.portrait} src="/jesse-munene-portrait.png" alt="Jesse Munene campaign portrait" width={720} height={820} priority />
              </div>
              <div className={styles.portraitCaption}>
                <span className={styles.portraitLabel}>The Mr. 50K campaign</span>
                <strong>Jesse Munene</strong>
                <span>Westlands · 2027</span>
              </div>
              <span className={styles.portraitAccent} aria-hidden="true">50K</span>
            </div>
          </div>
        </section>

        <section className={styles.stats} aria-label="Campaign at a glance">
          <div className={styles.container + " " + styles.statsGrid}>
            <div className={styles.stat}><strong>50,000</strong><span>Combined vote goal</span></div>
            <div className={styles.stat}><strong>5</strong><span>Westlands wards</span></div>
            <div className={styles.stat}><strong>2027</strong><span>General election</span></div>
          </div>
        </section>

        <section className={styles.section} id="campaign">
          <div className={styles.container + " " + styles.campaignGrid}>
            <div>
              <p className={styles.sectionKicker}>01 / The campaign</p>
              <h2>A campaign built around <span>one clear number.</span></h2>
            </div>
            <div className={styles.campaignText}>
              <p>
                The name “Mr. 50K” describes the campaign’s stated electoral
                goal: 50,000 votes across the five wards that make up Westlands
                Constituency. The figure is about votes. It is not a donation,
                fundraising or membership target.
              </p>
              <p>
                The campaign looks towards the 2027 General Election and the
                Westlands parliamentary seat. Its stated scope is constituency-wide,
                bringing all five wards into the same public campaign conversation.
              </p>
              <p>
                This website is the campaign’s public information point. It is
                intended to carry confirmed information about the campaign,
                its public announcements and any future updates that are
                verified for publication.
              </p>
              <div className={styles.partyLine}>
                <span className={styles.partySwatch} aria-hidden="true" />
                <span>Wiper Patriotic Front</span><span className={styles.partyDivider}>/</span>
                <span>Westlands Constituency</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.goalSection} id="50k">
          <div className={styles.container}>
            <div className={styles.goalIntro}>
              <p className={styles.sectionKicker}>02 / Understanding the target</p>
              <h2>What does <span>50K</span> stand for?</h2>
              <p>
                It is a single constituency-wide vote goal. The number connects
                the campaign name to the five wards of Westlands and the 2027
                parliamentary race.
              </p>
            </div>
            <div className={styles.goalGrid}>
              <article className={styles.goalCard}>
                <span className={styles.goalIndex}>A</span>
                <strong>50,000</strong>
                <h3>The stated vote goal</h3>
                <p>The campaign’s headline target is 50,000 votes across Westlands Constituency.</p>
              </article>
              <article className={styles.goalCard}>
                <span className={styles.goalIndex}>B</span>
                <strong>Five</strong>
                <h3>Wards in the scope</h3>
                <p>Kitisuru, Parklands / Highridge, Karura, Kangemi and Mountain View.</p>
              </article>
              <article className={styles.goalCard}>
                <span className={styles.goalIndex}>C</span>
                <strong>2027</strong>
                <h3>The election year</h3>
                <p>The campaign is focused on the 2027 General Election and the Westlands MP seat.</p>
              </article>
            </div>
            <p className={styles.goalFootnote}>
              The 50,000 figure is presented as one combined target. No individual
              vote quota for any ward is being stated here.
            </p>
          </div>
        </section>

        <section className={styles.wardsSection} id="wards">
          <div className={styles.container}>
            <div className={styles.sectionHeading}>
              <p className={styles.sectionKicker}>03 / The constituency</p>
              <h2>Five wards. <span>One Westlands.</span></h2>
              <p>
                The campaign’s stated scope covers all five wards of Westlands
                Constituency. Each ward is part of the same constituency-wide goal.
              </p>
            </div>
            <div className={styles.wardsGrid}>
              {wards.map((ward) => (
                <article className={styles.wardCard} key={ward.name}>
                  <span className={styles.wardNumber}>{ward.number}</span>
                  <h3>{ward.name}</h3>
                  <p>{ward.detail}</p>
                  <span className={styles.wardCaption}>Westlands Constituency</span>
                </article>
              ))}
            </div>
            <div className={styles.wardClosing}>
              <span className={styles.wardClosingMark}>5 / 5</span>
              <p>
                Five wards are named in the campaign goal. The target is
                constituency-wide, rather than five separate targets.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.partySection} id="party">
          <div className={styles.container + " " + styles.partyGrid}>
            <div className={styles.partySeal} aria-label="Wiper Patriotic Front abbreviation">
              <span>WPF</span><small>Wiper Patriotic Front</small>
            </div>
            <div className={styles.partyCopy}>
              <p className={styles.sectionKicker}>04 / Party affiliation</p>
              <h2>Wiper Patriotic <span>Front.</span></h2>
              <p>
                The campaign identifies with the Wiper Patriotic Front (WPF).
                The party affiliation is part of the campaign’s public identity
                and is reflected in the website’s blue, white and earth-red
                visual direction.
              </p>
              <p>
                Party affiliation and a candidate’s formal nomination are
                different matters. This website identifies the stated party
                association; it does not claim that a formal nomination has
                been issued or verified.
              </p>
              <span className={styles.partyTag}>WPF · Westlands · 2027</span>
            </div>
          </div>
        </section>

        <section className={styles.principlesSection}>
          <div className={styles.container}>
            <div className={styles.sectionHeading}>
              <p className={styles.sectionKicker}>05 / Public information</p>
              <h2>Clear information. <span>Clearly presented.</span></h2>
              <p>
                A campaign website should make it easy to distinguish confirmed
                information from details that have not yet been announced.
              </p>
            </div>
            <div className={styles.principlesGrid}>
              <article><span>01</span><h3>Confirmed details</h3><p>Names, dates, affiliations and announcements should be published only when they have been confirmed.</p></article>
              <article><span>02</span><h3>Transparent updates</h3><p>When public campaign information becomes available, this website can provide a clear place to find it.</p></article>
              <article><span>03</span><h3>No invented claims</h3><p>Unverified biographies, promises, endorsements, events and contact details do not belong on the public site.</p></article>
            </div>
          </div>
        </section>

        <section className={styles.faqSection} id="faq">
          <div className={styles.container + " " + styles.faqGrid}>
            <div className={styles.faqIntro}>
              <p className={styles.sectionKicker}>06 / Questions and answers</p>
              <h2>Campaign <span>FAQs.</span></h2>
              <p>
                A quick reference to the campaign name, the five wards, the
                election year and the information currently confirmed for this site.
              </p>
            </div>
            <div className={styles.faqList}>
              {faqs.map((faq, index) => (
                <details className={styles.faqItem} key={faq.question}>
                  <summary><span>{String(index + 1).padStart(2, "0")}</span>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.updatesSection} id="updates">
          <div className={styles.container + " " + styles.updatesInner}>
            <div>
              <p className={styles.sectionKicker}>07 / Campaign updates</p>
              <h2>Stay informed.</h2>
              <p>
                Confirmed public meetings, campaign announcements and other
                public updates will be published here as they become available.
                No upcoming event schedule has been confirmed on this website yet.
              </p>
              <p>
                Check back for updates rather than relying on unverified dates
                or forwarded announcements.
              </p>
            </div>
            <div className={styles.updatesMark} aria-hidden="true">
              <span>50K</span><small>WESTLANDS · 2027</small>
            </div>
          </div>
        </section>

        <section className={styles.contactSection} id="contact">
          <div className={styles.container + " " + styles.contactInner}>
            <p className={styles.sectionKicker}>08 / Contact and information</p>
            <h2>Follow the campaign information.</h2>
            <p>
              Follow this website for verified campaign information and
              announcements, or follow Jesse Munene on Instagram.
            </p>
            <div className={styles.contactActions}>
              <a
                className={styles.buttonLight}
                href="https://www.instagram.com/jessemunene_/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a className={styles.buttonLight} href="#top">Return to the top</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container + " " + styles.footerInner}>
          <a className={styles.footerBrand} href="#top">
            <span className={styles.footerMark}>JM</span>
            <span><strong>Jesse Munene</strong><small>Westlands · 2027</small></span>
          </a>
          <p>Wiper Patriotic Front · Westlands Constituency, Nairobi</p>
          <span className={styles.footerCopyright}>© 2026 Jesse Munene campaign website</span>
          <a className={styles.developerCredit} href="https://elvis-bitolo.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Visit Elvis Bitolo’s portfolio — opens in a new tab">Designed &amp; Developed by Elvis Bitolo <span className={styles.developerArrow} aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </div>
  );
}
