import Image from "next/image";
import styles from "./page.module.css";

const wards = [
  "Kitisuru",
  "Parklands / Highridge",
  "Karura",
  "Kangemi",
  "Mountain View",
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
            <a href="#campaign">The campaign</a>
            <a href="#wards">Five wards</a>
            <a href="#updates">Updates</a>
            <a className={styles.navCta} href="#contact">Get involved</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={styles.container + " " + styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>
                <span className={styles.kickerDot} />
                Wiper Patriotic Front · Westlands
              </p>
              <h1>
                50,000 votes.
                <span> Five wards.</span>
                One Westlands.
              </h1>
              <p className={styles.heroLead}>
                Jesse Munene — Mr. 50K — is asking Westlands residents to unite
                behind a 50,000-vote goal for the 2027 parliamentary election.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.buttonPrimary} href="#campaign">Discover the campaign</a>
                <a className={styles.buttonSecondary} href="#wards">Explore the five wards</a>
              </div>
              <p className={styles.heroNote}>
                “Please give me 50,000 votes in 5 wards to win the Westlands MP seat 2027.”
              </p>
            </div>

            <div className={styles.portraitPanel}>
              <div className={styles.portraitFrame}>
                <Image
                  className={styles.portrait}
                  src="/jesse-munene-portrait.png"
                  alt="Jesse Munene campaign portrait"
                  width={720}
                  height={820}
                  priority
                />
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

        <section className={styles.stats} aria-label="Campaign goal">
          <div className={styles.container + " " + styles.statsGrid}>
            <div className={styles.stat}>
              <strong>50,000</strong>
              <span>Vote goal</span>
            </div>
            <div className={styles.stat}>
              <strong>5</strong>
              <span>Westlands wards</span>
            </div>
            <div className={styles.stat}>
              <strong>2027</strong>
              <span>General election</span>
            </div>
          </div>
        </section>

        <section className={styles.section} id="campaign">
          <div className={styles.container + " " + styles.campaignGrid}>
            <div>
              <p className={styles.sectionKicker}>The campaign</p>
              <h2>What does <span>Mr. 50K</span> mean?</h2>
            </div>
            <div className={styles.campaignText}>
              <p>
                The name “Mr. 50K” is a vote goal: 50,000 votes across the five
                wards of Westlands Constituency. It is not a fundraising target.
              </p>
              <p>
                The campaign is centred on a constituency-wide appeal to
                residents in every ward ahead of the 2027 General Election.
                This website will share confirmed campaign information,
                announcements and public updates as they become available.
              </p>
              <div className={styles.partyLine}>
                <span className={styles.partySwatch} aria-hidden="true" />
                <span>Wiper Patriotic Front</span>
                <span className={styles.partyDivider}>/</span>
                <span>Westlands Constituency</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.wardsSection} id="wards">
          <div className={styles.container}>
            <div className={styles.sectionHeading}>
              <p className={styles.sectionKicker}>One constituency</p>
              <h2>Five wards. <span>One shared goal.</span></h2>
              <p>The 50K vote goal brings the whole of Westlands into one campaign conversation.</p>
            </div>
            <div className={styles.wardsGrid}>
              {wards.map((ward, index) => (
                <article className={styles.wardCard} key={ward}>
                  <span className={styles.wardNumber}>0{index + 1}</span>
                  <h3>{ward}</h3>
                  <span className={styles.wardCaption}>Westlands Constituency</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.updatesSection} id="updates">
          <div className={styles.container + " " + styles.updatesInner}>
            <div>
              <p className={styles.sectionKicker}>Campaign updates</p>
              <h2>Stay informed.</h2>
              <p>
                Confirmed public meetings, campaign announcements and other
                updates will be published here. No upcoming events have been
                announced on this website yet.
              </p>
            </div>
            <div className={styles.updatesMark} aria-hidden="true">
              <span>50K</span>
              <small>WESTLANDS · 2027</small>
            </div>
          </div>
        </section>

        <section className={styles.contactSection} id="contact">
          <div className={styles.container + " " + styles.contactInner}>
            <p className={styles.sectionKicker}>Be part of the conversation</p>
            <h2>Westlands is part of this story.</h2>
            <p>
              Follow this website for verified campaign information and
              announcements. Official contact channels will be published here
              once confirmed.
            </p>
            <a className={styles.buttonLight} href="#top">Back to top</a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container + " " + styles.footerInner}>
          <a className={styles.footerBrand} href="#top">
            <span className={styles.footerMark}>JM</span>
            <span>
              <strong>Jesse Munene</strong>
              <small>Westlands · 2027</small>
            </span>
          </a>
          <p>Wiper Patriotic Front · Westlands Constituency, Nairobi</p>
          <span className={styles.footerCopyright}>© 2026 Jesse Munene campaign website</span>
        </div>
      </footer>
    </div>
  );
}
