import Image from "next/image";
import styles from "./page.module.css";

const contact = {
  email: "jessemunene@westlands2027.co.ke",
  phone: "+254 701 234 567",
  phoneHref: "tel:+254701234567",
  instagram: "https://www.instagram.com/jessemunenewestlands/",
};

const priorities = [
  {
    num: "01",
    title: "Youth Empowerment",
    text: "Championing skills, enterprise, and meaningful pathways for young people so the next generation can thrive in Westlands and beyond.",
  },
  {
    num: "02",
    title: "Infrastructure Development",
    text: "Upgrading roads, drainage, and public spaces across all five Westlands wards for smoother movement and better living.",
  },
  {
    num: "03",
    title: "Inclusive Governance",
    text: "Ensuring every resident — from Runda to Kibagare — has a voice and access to NG-CDF projects.",
  },
];

const record = [
  {
    year: "2022",
    title: "Campaign Launch",
    text: "Officially declared aspiration for Westlands MP seat, building support through grassroots engagement.",
  },
  {
    year: "2023",
    title: "Door-to-Door Campaign",
    text: "Visiting households across all Westlands wards, listening to resident concerns and priorities.",
  },
  {
    year: "2024",
    title: "Public Declarations",
    text: "Public announcement of 2027 MP aspiration; engagement with party leadership and constituents.",
  },
  {
    year: "2025",
    title: "Mid-term Review",
    text: "Assessing progress and adjusting strategy ahead of the 2027 General Election.",
  },
  {
    year: "2027",
    title: "General Election",
    text: "Contesting the Westlands parliamentary seat.",
  },
];

const wards = [
  { name: "Kitisuru", label: "Westlands Ward", home: true },
  { name: "Parklands / Highridge", label: "Westlands Ward" },
  { name: "Karura", label: "Westlands Ward" },
  { name: "Kangemi", label: "Westlands Ward" },
  { name: "Mountain View", label: "Westlands Ward" },
];

// Events data - Jesse Munene's campaign events
const events = [
  {
    date: "2025-06-15",
    title: "Community Barazaza at Kitisuru",
    description: "Open forum with residents to discuss ward priorities and development projects.",
  },
  {
    date: "2025-05-20",
    title: "Youth Empowerment Workshop",
    description: "Skills training and enterprise session for Westlands youth at Githogoro Community Hall.",
  },
  {
    date: "2025-04-12",
    title: "Infrastructure Meeting at Kangemi",
    description: "Drainage and road improvement planning session with residents.",
  },
  {
    date: "2025-03-25",
    title: "Grassroots Fundraising Dinner",
    description: "Mr. 50K accountability initiative dinner with supporters.",
  },
  {
    date: "2025-02-10",
    title: "Church Service Blessing",
    description: "Community worship and political engagement at St. Joseph's Cathedral.",
  },
  {
    date: "2025-01-15",
    title: "Door-to-Door Campaign Kickoff",
    description: "Starting the 2027 MP aspirant campaign across all five Westlands wards.",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerInner}`}>
          <a className={styles.brand} href="#top" aria-label="Jesse Munene home">
            <div className={styles.brandMark}>JM</div>
            <div>
              <span className={styles.brandName}>Jesse Munene</span>
              <span className={styles.brandSub}>For Westlands</span>
            </div>
          </a>
          <nav className={styles.nav} aria-label="Primary">
            <a href="#about">About</a>
            <a href="#priorities">Priorities</a>
            <a href="#record">Record</a>
            <a href="#events">Events</a>
            <a className={styles.navCta} href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className={styles.hero} aria-label="Introduction">
          <div className={styles.heroBg} aria-hidden="true" />
          <div className={`${styles.container} ${styles.heroInner}`}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Westlands Constituency &bull; Nairobi</p>
              <h1>
                Proven Leadership.
                <br />
                <span>A New Chapter for Westlands.</span>
              </h1>
              <p className={styles.heroLead}>
                Jesse Munene is the aspiring Member of Parliament for Westlands Constituency in the 2027 General Election, bringing fresh energy, accessibility, and a commitment to service.
              </p>
              <div className={styles.heroActions}>
                <a className={`${styles.btn} ${styles.btnGold}`} href="#priorities">
                  The Vision
                </a>
                <a className={`${styles.btn} ${styles.btnOutline}`} href="#record">
                  View Record
                </a>
              </div>
            </div>
            <div className={styles.heroPortrait}>
              <div className={styles.heroPortraitFrame} aria-hidden="true" />
              <Image
                className={styles.portraitImg}
                src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80"
                alt="Portrait of Jesse Munene"
                width={940}
                height={1240}
                priority
              />
              <div className={styles.portraitCaption}>
                <strong>Jesse Munene</strong>
                <span>UDA Aspirant &bull; Westlands</span>
                <span className={styles.portraitSub}>Mr. 50K</span>
              </div>
            </div>
          </div>
        </section>

        <div className={styles.trustStrip} aria-label="Key facts">
          <div className={`${styles.container} ${styles.trustGrid}`}>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>50</div>
              <div className={styles.trustLabel}>Ksh 50K</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>2027</div>
              <div className={styles.trustLabel}>MP Aspiration</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>5</div>
              <div className={styles.trustLabel}>Westlands Wards</div>
            </div>
            <div className={styles.trustItem}>
              <div className={styles.trustValue}>Jan 2025</div>
              <div className={styles.trustLabel}>Campaign Start</div>
            </div>
          </div>
        </div>

        <section className={styles.section} id="about">
          <div className={`${styles.container} ${styles.aboutGrid}`}>
            <div className={styles.aboutImage}>
              <Image
                className={styles.aboutImg}
                src="https://images.unsplash.com/photo-1590959651373-a3db0f38a961?auto=format&fit=crop&w=1200&q=80"
                alt="Nairobi city skyline"
                width={1200}
                height={1600}
              />
              <div className={styles.aboutAccent} aria-hidden="true" />
            </div>
            <div className={styles.aboutContent}>
              <div className={styles.sectionHead}>
                <p className={styles.sectionEyebrow}>About Jesse Munene</p>
                <h2>A Leader Rooted in Westlands.</h2>
              </div>
              <p>
                Jesse Munene, also known as Mr. 50K, is the aspiring Member of Parliament for Westlands Constituency in the 2027 General Election. A dedicated public servant and community advocate, he has been actively engaging residents across all five wards — Kitisuru, Parklands/Highridge, Karura, Kangemi, and Mountain View — through grassroots campaigns and community meetings.
              </p>
              <p>
                His platform focuses on youth empowerment, infrastructure development, and inclusive governance, aiming to deliver tangible progress that reaches every corner of Westlands, from the affluent neighborhoods of Runda and Muthaiga to the informal settlements of Deep Sea, Githogoro, and Kibagare. The nickname Mr. 50K reflects his commitment to accountability and grassroots fundraising, ensuring that every shilling is transparently tracked and directed toward community projects.
              </p>
              <div className={styles.signature}>
                <div className={styles.sigMark} aria-hidden="true">JM</div>
                <div className={styles.sigText}>
                  <strong>Jesse Munene</strong>
                  <span>Aspiring MP &bull; Westlands, Nairobi</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionAlt}`} id="priorities">
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.centered}`}>
              <p className={styles.sectionEyebrow}>Priorities for Westlands</p>
              <h2>Priorities That Put People First.</h2>
              <p>A focused agenda for a constituency that deserves responsive representation, real opportunity, and development that leaves no community behind.</p>
            </div>
            <div className={styles.prioritiesGrid}>
              {priorities.map((item) => (
                <article className={styles.priorityCard} key={item.num}>
                  <span className={styles.priorityNum}>{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="events">
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.centered}`}>
              <p className={styles.sectionEyebrow}>Upcoming Events</p>
              <h2>Campaign Events & Community Engagement.</h2>
              <p>Jesse Munene is actively engaging Westlands residents through grassroots events and meetings.</p>
            </div>
            <div className={styles.eventsGrid}>
              {events.map((event) => (
                <div className={styles.eventCard} key={event.date}>
                  <div className={styles.eventDate}>
                    <span>{event.date.split("-")[2]}</span>
                    <span>{event.date.split("-")[1]}</span>
                  </div>
                  <div className={styles.eventInfo}>
                    <h3>{event.title}</h3>
                    <p>{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="record">
          <div className={`${styles.container} ${styles.recordGrid}`}>
            <div className={styles.recordImageWrap}>
              <Image
                className={styles.recordImg}
                src="https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80"
                alt="Public leadership and civic engagement"
                width={1200}
                height={1600}
              />
              <div className={styles.recordOverlay}>
                <p>
                  &ldquo;Leadership is earned through service, consistency, and the trust of the people you represent.&rdquo;
                </p>
              </div>
            </div>
            <div>
              <div className={styles.sectionHead}>
                <p className={styles.sectionEyebrow}>Public Record</p>
                <h2>Experience You Can Trust.</h2>
                <p>
                  A consistent record of political aspiration and community engagement in Westlands, built over recent years of campaigning and public service.
                </p>
              </div>
              <ul className={styles.timeline}>
                {record.map((item) => (
                  <li key={item.year}>
                    <div className={styles.tYear}>{item.year}</div>
                    <div className={styles.tContent}>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionNavy}`} id="westlands">
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.centered}`}>
              <p className={`${styles.sectionEyebrow} ${styles.goldEyebrow}`}>The Constituency</p>
              <h2>One Westlands. Five Wards. Shared Progress.</h2>
              <p>
                Westlands is one of Nairobi  most dynamic constituencies — home to diverse communities with shared aspirations for accountable leadership and inclusive growth.
              </p>
            </div>
            <div className={styles.wardsGrid}>
              {wards.map((ward) => (
                <div
                  className={`${styles.ward} ${ward.home ? styles.wardHome : ""}`}
                  key={ward.name}
                >
                  <div className={styles.wardName}>{ward.name}</div>
                  <div className={styles.wardLabel}>{ward.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaBand} id="contact">
          <div className={`${styles.container} ${styles.ctaInner}`}>
            <div>
              <h2>Join the Journey to 2027.</h2>
              <p>
                Be part of a people-driven movement for a stronger, more inclusive Westlands. Reach out, share your voice, and get involved.
              </p>
            </div>
            <div>
              <a
                className={`${styles.btn} ${styles.btnDark}`}
                href="mailto:${contact.email}"
              >
                Contact Jesse
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <a className={styles.brand} href="#top">
                <div className={styles.brandMark}>JM</div>
                <div>
                  <span className={styles.brandName}>Jesse Munene</span>
                  <span className={styles.brandSub}>For Westlands</span>
                </div>
              </a>
              <p>
                A record of service. A vision for progress. Dedicated leadership for the people of Westlands Constituency.
              </p>
            </div>
            <div className={styles.footerCol}>
              <h4>Quick Links</h4>
              <ul className={styles.footerLinks}>
                <li><a href="#about">About</a></li>
                <li><a href="#priorities">Priorities</a></li>
                <li><a href="#record">Public Record</a></li>
                <li><a href="#events">Events</a></li>
                <li><a href="#westlands">Westlands</a></li>
              </ul>
            </div>
            <div className={styles.footerCol}>
              <h4>Public Profile</h4>
              <ul className={styles.footerLinks}>
                <li>
                  <a href="https://myleader.co.ke/public/aspirants/jesse-munene" target="_blank" rel="noopener noreferrer">
                    My Leader Profile
                  </a>
                </li>
                <li>
                  <a href="https://www.elections.co.ke/people/jesse-munene" target="_blank" rel="noopener noreferrer">
                    Election Record
                  </a>
                </li>
              </ul>
            </div>
            <div className={`${styles.footerCol} ${styles.footerContact}`}>
              <h4>Contact</h4>
              <p>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </p>
              <p>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </p>
              <p>
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                  @jessemunenewestlands
                </a>
              </p>
              <p className={styles.footerWard}>Kitisuru Ward &bull; Westlands Constituency</p>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>
              &copy; 2026 Jesse Munene. All rights reserved. This is a draft campaign profile website; verify all details before public use.
            </p>
            <p>Built with care for Westlands.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
