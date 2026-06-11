import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Cpu,
  Network,
  ChartNoAxesCombined,
  ShieldCheck,
  TerminalSquare,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarCheck,
  MessageSquareText,
  FileText,
  Users,
  Zap,
  Check,
  Mail,
  Phone,
  MapPin,
  Bot,
  Workflow,
  Lock,
  Gauge,
  Layers3,
  Sparkles,
  Orbit,
  BrainCircuit,
  ScanLine,
  Boxes,
  Radar,
  Command,
  Activity,
  Database,
  Route,
  PanelTop,
  MousePointer2
} from 'lucide-react';

import RobotFigure from './components/RobotFigure.jsx';
import SystemMap from './components/SystemMap.jsx';
import PersonaModes from './components/PersonaModes.jsx';

import SylvexaRobotBg from './components/images/sylvexa robot.png';
import HandImage from './components/images/hand.png';
import SylvexaLogo from './components/images/logo.png';

const navItems = [
  { label: 'Home', path: 'home' },
  { label: 'Features', path: 'features' },
  { label: 'Solutions', path: 'solutions' },
  { label: 'Pricing', path: 'pricing' },
  { label: 'About', path: 'about' },
  { label: 'Contact', path: 'contact' }
];

const capabilities = [
  {
    code: '01',
    icon: Cpu,
    title: 'Automate daily work',
    text: 'Sylvexa handles follow-ups, reminders, client replies, reports, summaries, content drafts, and routine admin before they steal your day.'
  },
  {
    code: '02',
    icon: Network,
    title: 'Connect your tools',
    text: 'Bring email, calendar, CRM, documents, tasks, and customer messages into one intelligent operating layer that knows what to do next.'
  },
  {
    code: '03',
    icon: ChartNoAxesCombined,
    title: 'Spot what matters',
    text: 'Sylvexa watches for missed leads, slow responses, weak workflows, customer patterns, and growth opportunities hiding in the noise.'
  },
  {
    code: '04',
    icon: ShieldCheck,
    title: 'Assist like a partner',
    text: 'Ask Sylvexa what needs attention, what to fix, what to send, or what to improve. It gives clear options and keeps you in control.'
  }
];

const intelligenceModules = [
  {
    icon: MessageSquareText,
    title: 'Client communication',
    text: 'Draft replies, follow-ups, updates, proposals, and reminders so conversations keep moving.',
    signal: 'reply layer'
  },
  {
    icon: CalendarCheck,
    title: 'Calendar intelligence',
    text: 'Prepare your day, detect overload, suggest better meeting flow, and remind you what matters.',
    signal: 'schedule layer'
  },
  {
    icon: FileText,
    title: 'Reports and summaries',
    text: 'Turn activity into clean summaries, weekly reports, action lists, and decision-ready updates.',
    signal: 'brief layer'
  },
  {
    icon: Workflow,
    title: 'Workflow automation',
    text: 'Remove repetitive tasks across sales, admin, client work, team updates, and operations.',
    signal: 'automation layer'
  },
  {
    icon: Gauge,
    title: 'Business command centre',
    text: 'See leads, clients, tasks, risks, and opportunities from one clear operating interface.',
    signal: 'visibility layer'
  },
  {
    icon: Lock,
    title: 'Control stays with you',
    text: 'Sylvexa suggests, drafts, prepares, and automates — but you decide what gets approved.',
    signal: 'approval layer'
  }
];

const operatingModes = [
  {
    icon: BriefcaseBusiness,
    title: 'Founder mode',
    text: 'Know what to focus on, what to delegate, what to automate, and what needs your attention today.'
  },
  {
    icon: Users,
    title: 'Team mode',
    text: 'Keep everyone aligned with briefs, task summaries, client updates, and workflow visibility.'
  },
  {
    icon: Zap,
    title: 'Agency mode',
    text: 'Manage follow-ups, content drafts, campaign tasks, reports, and recurring admin without losing speed.'
  },
  {
    icon: Layers3,
    title: 'Service mode',
    text: 'Handle bookings, client messages, quotes, reminders, updates, and operations with less friction.'
  }
];

const plans = [
  {
    name: 'Starter',
    price: 'Early access',
    text: 'For founders and solo operators who want Sylvexa to organise daily work.',
    items: ['AI business assistant', 'Daily brief', 'Task support', 'Client follow-up drafts']
  },
  {
    name: 'Business',
    price: 'Most useful',
    text: 'For teams that want automation, connected tools, reports, and stronger operating flow.',
    items: ['Workflow automation', 'Team task visibility', 'Reports and summaries', 'Tool connections']
  },
  {
    name: 'Partner',
    price: 'Custom',
    text: 'For businesses that want a more advanced Sylvexa setup around their exact operation.',
    items: ['Custom workflows', 'Automation strategy', 'Priority setup', 'Business-specific assistant modes']
  }
];

const footerLinks = [
  {
    title: 'Product',
    links: [
      { label: 'Features', page: 'features' },
      { label: 'Solutions', page: 'solutions' },
      { label: 'Pricing', page: 'pricing' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About', page: 'about' },
      { label: 'Contact', page: 'contact' },
      { label: 'Book demo', page: 'contact' }
    ]
  },
  {
    title: 'Use cases',
    links: [
      { label: 'Follow-ups', page: 'solutions' },
      { label: 'Reports', page: 'features' },
      { label: 'Admin work', page: 'features' }
    ]
  }
];

function useLivingInterface() {
  useEffect(() => {
    const root = document.documentElement;

    const move = (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      root.style.setProperty('--cursor-x', `${event.clientX}px`);
      root.style.setProperty('--cursor-y', `${event.clientY}px`);
      root.style.setProperty('--grid-x', `${x * 26}px`);
      root.style.setProperty('--grid-y', `${y * 26}px`);
      root.style.setProperty('--stage-x', `${x * 24}px`);
      root.style.setProperty('--stage-y', `${y * 18}px`);
      root.style.setProperty('--rx', `${-y * 5}deg`);
      root.style.setProperty('--ry', `${x * 8}deg`);
    };

    const scroll = () => {
      const s = window.scrollY;

      root.style.setProperty('--big-word', `${s * 0.12}px`);
      root.style.setProperty('--slow', `${s * 0.08}px`);
      root.style.setProperty('--panel-y', `${s * 0.04}px`);
      root.style.setProperty('--gridSlide', `${s % 34}px`);
      root.style.setProperty('--scanY', `${(s * 0.18) % 100}%`);
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('scroll', scroll);
    scroll();

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('scroll', scroll);
    };
  }, []);
}

function useRevealSystem(activePage) {
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: '0px 0px -8% 0px'
      }
    );

    targets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, [activePage]);
}

function Header({ activePage, setActivePage }) {
  const [isCompressed, setIsCompressed] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY.current;
      const farEnough = currentScrollY > 220;

      if (scrollingDown && farEnough) {
        setIsCompressed(true);
      }

      if (!scrollingDown || currentScrollY < 160) {
        setIsCompressed(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const leftNav = navItems.slice(0, 3);
  const rightNav = navItems.slice(3);

  const goToPage = (page) => {
    setActivePage(page);
    setIsCompressed(false);
  };

  return (
    <nav className={`dynamic-nav ${isCompressed ? 'is-compressed' : ''}`}>
      <div className="dynamic-nav-shell">
        <div className="dynamic-nav-group nav-left">
          {leftNav.map((item) => (
            <button
              key={item.path}
              className={`dynamic-nav-link ${activePage === item.path ? 'active-link' : ''}`}
              onClick={() => goToPage(item.path)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button className="dynamic-brand logo-brand" onClick={() => goToPage('home')} aria-label="Sylvexa home">
          <span className="dynamic-logo-wrap">
            <img src={SylvexaLogo} alt="Sylvexa" />
          </span>
          <span className="dynamic-brand-status">online</span>
        </button>

        <div className="dynamic-nav-group nav-right">
          {rightNav.map((item) => (
            <button
              key={item.path}
              className={`dynamic-nav-link ${activePage === item.path ? 'active-link' : ''}`}
              onClick={() => goToPage(item.path)}
            >
              {item.label}
            </button>
          ))}

          <button className="dynamic-demo" onClick={() => goToPage('contact')}>
            <span>Book demo</span>
            <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </nav>
  );
}

function PageTransition({ activePage, isSwitching }) {
  return (
    <div className={`page-transition ${isSwitching ? 'is-switching' : ''}`} aria-hidden="true">
      <div className="transition-frame">
        <span>Loading module</span>
        <strong>{activePage}</strong>
        <em>Syncing Sylvexa operating layer</em>
      </div>
    </div>
  );
}

function PageIntro({ kicker, title, text, action, setActivePage }) {
  return (
    <section className="page-intro module-page-intro">
      <div className="wrap">
        <div className="kicker">{kicker}</div>
        <h1>{title}</h1>
        <p>{text}</p>

        {action && (
          <div className="actions">
            <button className="btn" onClick={() => setActivePage('contact')}>
              {action} <ArrowUpRight size={14} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function HeroSystemDecor() {
  return (
    <>
      <div className="hero-orbit" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="data-rain" aria-hidden="true">
        <span>FOLLOW-UP</span>
        <span>AUTOMATION</span>
        <span>REPORTING</span>
        <span>CLIENT MEMORY</span>
        <span>DAILY BRIEF</span>
        <span>WORKFLOW</span>
        <span>DECISION LAYER</span>
      </div>

      <div className="floating-command-card card-a" aria-hidden="true">
        <strong>Lead signal found</strong>
        <span>5 warm opportunities need action</span>
      </div>

      <div className="floating-command-card card-b" aria-hidden="true">
        <strong>Admin reduced</strong>
        <span>12 repeated tasks ready to automate</span>
      </div>

      <div className="floating-command-card card-c" aria-hidden="true">
        <strong>Brief ready</strong>
        <span>Revenue, clients, risks, next moves</span>
      </div>
    </>
  );
}

function SystemBootSequence() {
  const steps = [
    'Connect scattered business signals',
    'Detect repeated work and missed action',
    'Prepare the next useful move',
    'Keep the human in control'
  ];

  return (
    <section className="boot-section" data-reveal="system">
      <div className="wrap boot-grid">
        <div className="boot-title">
          <div className="kicker">System boot</div>
          <h2>The business loads into one intelligent layer.</h2>
        </div>

        <div className="boot-console">
          <div className="boot-top">
            <TerminalSquare size={18} />
            SYLVEXA / BOOT SEQUENCE
          </div>

          <div className="boot-lines">
            {steps.map((step, index) => (
              <div className="boot-line" key={step}>
                <span>0{index + 1}</span>
                <strong>{step}</strong>
                <em>ready</em>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CommandChamber({ setActivePage }) {
  return (
    <section className="chamber-section" data-reveal="panel">
      <div className="wrap chamber-grid">
        <div className="chamber-visual">
          <div className="chamber-core">
            <BrainCircuit size={56} />
            <strong>Sylvexa core</strong>
            <span>decision support / workflow memory / automation engine</span>
          </div>

          <div className="chamber-node node-one">
            <MessageSquareText size={18} />
            <span>Client replies</span>
          </div>

          <div className="chamber-node node-two">
            <CalendarCheck size={18} />
            <span>Calendar pressure</span>
          </div>

          <div className="chamber-node node-three">
            <FileText size={18} />
            <span>Reports ready</span>
          </div>

          <div className="chamber-node node-four">
            <Radar size={18} />
            <span>Risks detected</span>
          </div>
        </div>

        <div className="chamber-copy">
          <div className="kicker">AI command chamber</div>
          <h2>Not a dashboard. A working intelligence layer.</h2>
          <p>
            Dashboards show what already happened. Sylvexa watches what is happening, prepares what should happen next,
            and turns business noise into useful action.
          </p>

          <div className="actions">
            <button className="btn" onClick={() => setActivePage('features')}>
              Explore modules
            </button>
            <button className="btn ghost" onClick={() => setActivePage('contact')}>
              Build my setup
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function AutomationStory() {
  const story = [
    {
      icon: MousePointer2,
      label: 'Before',
      title: 'Work is scattered',
      text: 'Tasks live in messages, meetings, notes, documents, spreadsheets, and memory.'
    },
    {
      icon: ScanLine,
      label: 'During',
      title: 'Sylvexa reads the signal',
      text: 'It finds repeated tasks, slow replies, missed opportunities, unclear priorities, and manual work.'
    },
    {
      icon: Route,
      label: 'After',
      title: 'The next move is prepared',
      text: 'You get drafts, briefs, reminders, reports, workflow suggestions, and ready-to-approve actions.'
    }
  ];

  return (
    <section className="story-section" data-reveal="left">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="kicker">Automation story</div>
          </div>
          <div>
            <h2>From scattered work to prepared action.</h2>
            <p>
              Sylvexa does not just make the site look intelligent. The product idea is simple: connect the mess,
              understand the signal, and prepare the move.
            </p>
          </div>
        </div>

        <div className="story-rail">
          {story.map(({ icon: Icon, label, title, text }, index) => (
            <article className="story-card" key={title}>
              <div className="story-index">0{index + 1}</div>
              <Icon className="icon" strokeWidth={1.35} />
              <span>{label}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BusinessModes({ setActivePage }) {
  return (
    <section className="modes-section" data-reveal="panel">
      <div className="wrap modes-shell">
        <div className="modes-copy">
          <div className="kicker">Operating modes</div>
          <h2>Sylvexa adapts to the way you run.</h2>
          <p>
            A founder needs clarity. A team needs alignment. An agency needs speed. A service business needs reliable
            follow-through. Sylvexa can be shaped around the pressure point.
          </p>

          <button className="btn" onClick={() => setActivePage('solutions')}>
            View solutions
          </button>
        </div>

        <div className="mode-orbit-list">
          {operatingModes.map(({ icon: Icon, title, text }, index) => (
            <article className="mode-orbit-card" key={title}>
              <div className="mode-number">0{index + 1}</div>
              <Icon className="icon" strokeWidth={1.35} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AccessTerminal({ setActivePage }) {
  return (
    <section className="access-terminal-section" data-reveal="system">
      <div className="wrap access-terminal">
        <div className="terminal-map">
          <div className="terminal-ring ring-one" />
          <div className="terminal-ring ring-two" />
          <div className="terminal-ring ring-three" />

          <div className="terminal-center">
            <Command size={34} />
            <strong>Access Sylvexa</strong>
            <span>early setup / workflow mapping / automation design</span>
          </div>
        </div>

        <div className="terminal-copy">
          <div className="kicker">Final access</div>
          <h2>Make the business feel lighter.</h2>
          <p>
            Sylvexa gives you the automation, intelligence, and daily support of a business assistant — without hiring
            another person or managing another complicated tool.
          </p>

          <div className="actions">
            <button className="btn" onClick={() => setActivePage('contact')}>
              Get early access <ArrowUpRight size={14} />
            </button>
            <button className="btn ghost" onClick={() => setActivePage('contact')}>
              Book a walkthrough
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage({ setActivePage, consoleLine, setConsoleLine }) {
  return (
    <main id="top">
      <section className="hero">
        <HeroSystemDecor />

        <div className="hero-robot-bg" aria-hidden="true">
          <img src={SylvexaRobotBg} alt="" />
        </div>

        <div className="wrap hero-grid">
          <div className="hero-copy reveal">
            <div className="eyebrow">
              <span className="square-led" />
              <span>Your AI business assistant</span>
              <span className="eyebrow-line" />
            </div>

            <h1>
              Run your business with <span className="cut">a second mind.</span>
            </h1>

            <p className="lead">
              <strong>Sylvexa is an AI automation platform that works like a business partner.</strong> It helps you
              follow up faster, organise tasks, prepare reports, manage client communication, and find the next move
              before work becomes chaos.
            </p>

            <div className="command-line">
              <div>
                <span>Sylvexa:</span> “Three leads have gone quiet. I drafted follow-ups you can send today.”
              </div>
              <div>
                <span>Sylvexa:</span> “Your weekly report is ready. I highlighted the numbers that need action.”
              </div>
              <div>
                <span>Sylvexa:</span> “Your team is repeating the same task every day. I can automate it.”
              </div>
            </div>

            <div className="actions">
              <button className="btn" onClick={() => setActivePage('contact')}>
                Book a demo
              </button>
              <button className="btn ghost" onClick={() => setActivePage('features')}>
                See what Sylvexa does
              </button>
            </div>
          </div>

          <div className="stage" aria-label="Living Sylvexa interface preview">
            <div className="screen">
              <div className="screen-top">
                <span>Live AI business assistant</span>
                <span className="status">
                  <i />
                  online
                </span>
              </div>

              <div className="screen-body">
                <div className="dialogue">
                  <div className="msg">
                    <b>You:</b> Sylvexa, what should I handle first?
                  </div>
                  <div className="msg">
                    <b>Sylvexa:</b> Start with sales follow-ups. I found five warm leads, wrote the messages, and ranked
                    them by urgency.
                  </div>
                </div>

                <div className="robot-presence">
                  <RobotFigure />
                </div>

                <div className="system-strip">
                  <div className="metric">
                    <span>Tasks prepared</span>
                    <b>184</b>
                  </div>
                  <div className="metric">
                    <span>Hours saved</span>
                    <b>37</b>
                  </div>
                  <div className="metric">
                    <span>Tools connected</span>
                    <b>12</b>
                  </div>
                </div>
              </div>
            </div>

            <div className="side-panel">
              <strong>02:17</strong>
              <p>Sylvexa found a client follow-up before it became a missed opportunity.</p>
            </div>
          </div>
        </div>
      </section>

      <SystemBootSequence />

      <section id="presence" className="capability-section" data-reveal="panel">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="kicker">What Sylvexa does</div>
            </div>
            <div>
              <h2>Less busywork. More business.</h2>
              <p>
                Sylvexa helps founders, small teams, creators, agencies, and service businesses remove repetitive work
                while staying close to every important decision.
              </p>
            </div>
          </div>

          <div className="capability-mosaic">
            {capabilities.map(({ code, icon: Icon, title, text }) => (
              <article className="tile capability-tile" data-code={code} key={code}>
                <Icon className="icon" strokeWidth={1.35} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CommandChamber setActivePage={setActivePage} />

      <section id="systems" className="systems-section" data-reveal="left">
        <div className="systems-hand" aria-hidden="true">
          <img src={HandImage} alt="" />
        </div>

        <div className="wrap alive">
          <div className="alive-left">
            <div>
              <div className="kicker">Why businesses use it</div>
              <h2>One place for action.</h2>
            </div>

            <p>
              Most businesses lose time because work is scattered across messages, notes, spreadsheets, calendars, and
              people. Sylvexa brings the work together, explains what matters, and helps complete the next step.
            </p>

            <div className="actions compact-actions">
              <button className="btn" onClick={() => setActivePage('solutions')}>
                Show me how it works
              </button>
            </div>
          </div>

          <SystemMap />
        </div>
      </section>

      <AutomationStory />

      <BusinessModes setActivePage={setActivePage} />

      <section className="console-section" data-reveal="system">
        <div className="wrap console-grid">
          <div>
            <div className="kicker">Try the feeling</div>
            <h2>Ask. Decide. Move.</h2>
          </div>

          <div className="console-box">
            <div className="console-top">
              <TerminalSquare size={18} /> SYLVEXA / COMMAND
            </div>

            <p>{consoleLine}</p>

            <div className="console-actions">
              <button
                onClick={() =>
                  setConsoleLine('Pipeline checked. Five leads are warm enough for a same-day follow-up.')
                }
              >
                Check sales
              </button>

              <button
                onClick={() =>
                  setConsoleLine('Calendar cleaned. Two meetings can become short updates and one decision needs you.')
                }
              >
                Clean calendar
              </button>

              <button
                onClick={() =>
                  setConsoleLine(
                    'Morning brief prepared. Revenue, clients, tasks, and risks are separated into clear actions.'
                  )
                }
              >
                Prepare brief
              </button>
            </div>
          </div>
        </div>
      </section>

      <AccessTerminal setActivePage={setActivePage} />
    </main>
  );
}

function FeaturesPage({ setActivePage }) {
  return (
    <main>
      <PageIntro
        kicker="Features"
        title="AI modules for the work that slows you down."
        text="Sylvexa reduces repeated admin, scattered communication, forgotten follow-ups, unclear priorities, and manual reporting by turning them into prepared actions."
        action="Book a feature walkthrough"
        setActivePage={setActivePage}
      />

      <section className="feature-lab-section" data-reveal="system">
        <div className="wrap feature-lab">
          <div className="feature-lab-main">
            <div className="kicker">Feature lab</div>
            <h2>Each module handles a different part of business pressure.</h2>
            <p>
              Sylvexa does not need to replace your tools. It sits above them as an operating layer that reads what is
              happening and prepares the work that should happen next.
            </p>

            <button className="btn" onClick={() => setActivePage('contact')}>
              Build my assistant
            </button>
          </div>

          <div className="feature-module-grid">
            {intelligenceModules.map(({ icon: Icon, title, text, signal }) => (
              <article className="feature-module" key={title}>
                <span>{signal}</span>
                <Icon className="icon" strokeWidth={1.35} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="console-section" data-reveal="panel">
        <div className="wrap console-grid">
          <div>
            <div className="kicker">What changes</div>
            <h2>Your business stops waiting for you to remember everything.</h2>
          </div>

          <div className="console-box">
            <div className="console-top">
              <Bot size={18} /> SYLVEXA / FEATURE BRIEF
            </div>
            <p>
              Sylvexa prepares the work, highlights what needs attention, drafts the next step, and gives you a clean
              way to approve or adjust before anything goes out.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function SolutionsPage({ setActivePage }) {
  return (
    <main>
      <PageIntro
        kicker="Solutions"
        title="Built for the people carrying the business."
        text="Sylvexa helps the operator, the founder, the manager, the creator, and the team that has too much happening at once."
        action="Find my use case"
        setActivePage={setActivePage}
      />

      <section className="solution-matrix-section" data-reveal="panel">
        <div className="wrap solution-matrix">
          {operatingModes.map(({ icon: Icon, title, text }, index) => (
            <article className="solution-panel" key={title}>
              <div className="solution-index">0{index + 1}</div>
              <Icon className="icon" strokeWidth={1.35} />
              <h3>{title}</h3>
              <p>{text}</p>
              <button className="btn ghost" onClick={() => setActivePage('contact')}>
                Map this mode
              </button>
            </article>
          ))}
        </div>
      </section>

      <AccessTerminal setActivePage={setActivePage} />
    </main>
  );
}

function PricingPage({ setActivePage }) {
  return (
    <main>
      <PageIntro
        kicker="Pricing"
        title="Start simple. Grow into a smarter operation."
        text="Sylvexa can begin as a daily assistant and grow into a connected automation layer across your business."
        action="Request early access"
        setActivePage={setActivePage}
      />

      <section className="pricing-system-section" data-reveal="system">
        <div className="wrap pricing-system">
          {plans.map((plan, index) => (
            <article className="pricing-tier" key={plan.name}>
              <div className="tier-top">
                <span>Access tier 0{index + 1}</span>
                <Sparkles size={18} />
              </div>

              <h3>{plan.name}</h3>
              <strong>{plan.price}</strong>
              <p>{plan.text}</p>

              <div className="plan-list">
                {plan.items.map((item) => (
                  <div key={item}>
                    <Check size={16} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <button className="btn plan-btn" onClick={() => setActivePage('contact')}>
                Choose {plan.name}
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function AboutPage({ setActivePage }) {
  return (
    <main>
      <PageIntro
        kicker="About Sylvexa"
        title="A business assistant that feels present, useful, and calm."
        text="Sylvexa is designed around one belief: modern businesses do not need more dashboards. They need an intelligent partner that helps turn scattered work into clear action."
        action="Talk to Sylvexa"
        setActivePage={setActivePage}
      />

      <section className="manifesto-section" data-reveal="left">
        <div className="wrap manifesto-grid">
          <div className="manifesto-number">01</div>
          <div>
            <div className="kicker">Our direction</div>
            <h2>Not another app. A second operating mind.</h2>
            <p>
              Sylvexa should feel like someone inside your business understands the moving parts: the clients, the
              tasks, the pressure, the opportunities, and the next decision.
            </p>
          </div>
        </div>
      </section>

      <section className="manifesto-section alt" data-reveal="panel">
        <div className="wrap manifesto-grid">
          <div className="manifesto-number">02</div>
          <div>
            <div className="kicker">The goal</div>
            <h2>Help work feel lighter without making the business less human.</h2>
            <p>
              The future is not just more automation. It is better decisions, clearer focus, faster execution, and less
              pressure sitting in one person’s head.
            </p>

            <button className="btn" onClick={() => setActivePage('contact')}>
              Join early access
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactPage() {
  return (
    <main>
      <PageIntro
        kicker="Contact"
        title="Tell Sylvexa what your business needs help with."
        text="Book a walkthrough, request early access, or ask how Sylvexa could support your current workflow."
      />

      <section className="contact-terminal-section" data-reveal="system">
        <div className="wrap contact-grid">
          <div className="console-box contact-panel">
            <div className="console-top">
              <TerminalSquare size={18} /> DEMO REQUEST
            </div>

            <form
              className="contact-form"
              onSubmit={(event) => {
                event.preventDefault();

                const form = new FormData(event.currentTarget);
                const name = form.get('name');
                const email = form.get('email');
                const business = form.get('business');
                const message = form.get('message');

                const subject = encodeURIComponent('Sylvexa demo request');
                const body = encodeURIComponent(
                  `Name: ${name}\nEmail: ${email}\nBusiness: ${business}\n\nMessage:\n${message}`
                );

                window.location.href = `mailto:hello@sylvexa.ai?subject=${subject}&body=${body}`;
              }}
            >
              <label>
                Your name
                <input name="name" type="text" placeholder="Enter your name" required />
              </label>

              <label>
                Email address
                <input name="email" type="email" placeholder="you@company.com" required />
              </label>

              <label>
                Business type
                <input name="business" type="text" placeholder="Agency, service business, startup..." />
              </label>

              <label>
                What should Sylvexa help with?
                <textarea name="message" placeholder="Follow-ups, admin, reporting, automation, client messages..." />
              </label>

              <button className="btn" type="submit">
                Send demo request <ArrowUpRight size={14} />
              </button>
            </form>
          </div>

          <div className="contact-info">
            <div className="tile">
              <Mail className="icon" strokeWidth={1.35} />
              <h3>Email</h3>
              <p>hello@sylvexa.ai</p>
            </div>

            <div className="tile">
              <Phone className="icon" strokeWidth={1.35} />
              <h3>Demo</h3>
              <p>Request a walkthrough and we will map Sylvexa around your business workflow.</p>
            </div>

            <div className="tile">
              <MapPin className="icon" strokeWidth={1.35} />
              <h3>Built for</h3>
              <p>Founders, lean teams, agencies, service businesses, and modern operators.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Footer({ setActivePage }) {
  return (
    <footer className="premium-footer">
      <div className="wrap footer-shell">
        <div className="footer-main">
          <div className="footer-identity">
            <button className="footer-brand" onClick={() => setActivePage('home')}>
              <span className="footer-brand-mark" />
              <span>Sylvexa</span>
            </button>

            <p>
              Sylvexa is an AI automation and business assistant platform for founders, lean teams, agencies, and modern
              operators who want work to feel lighter and decisions to feel clearer.
            </p>

            <button className="footer-cta" onClick={() => setActivePage('contact')}>
              <span>Book a walkthrough</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="footer-link-grid">
            {footerLinks.map((group) => (
              <div className="footer-column" key={group.title}>
                <h4>{group.title}</h4>
                {group.links.map((link) => (
                  <button key={link.label} onClick={() => setActivePage(link.page)}>
                    {link.label}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="footer-system">
          <div>
            <span className="footer-label">System status</span>
            <strong>AI assistant layer / online</strong>
          </div>

          <div>
            <span className="footer-label">Built for</span>
            <strong>Founders / teams / service businesses</strong>
          </div>

          <div>
            <span className="footer-label">Focus</span>
            <strong>Automation / clarity / action</strong>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Sylvexa. All rights reserved.</span>
          <span>AI automation platform / Business operating companion</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useLivingInterface();

  const [activePage, setActivePageState] = useState('home');
  const [displayPage, setDisplayPage] = useState('home');
  const [isSwitching, setIsSwitching] = useState(false);
  const [consoleLine, setConsoleLine] = useState('Sylvexa is ready. Ask what your business needs next.');

  useRevealSystem(displayPage);

  const setActivePage = (nextPage) => {
    if (nextPage === displayPage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActivePageState(nextPage);
    setIsSwitching(true);

    window.setTimeout(() => {
      setDisplayPage(nextPage);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 360);

    window.setTimeout(() => {
      setIsSwitching(false);
    }, 850);
  };

  const page = useMemo(() => {
    const pages = {
      home: <HomePage setActivePage={setActivePage} consoleLine={consoleLine} setConsoleLine={setConsoleLine} />,
      features: <FeaturesPage setActivePage={setActivePage} />,
      solutions: <SolutionsPage setActivePage={setActivePage} />,
      pricing: <PricingPage setActivePage={setActivePage} />,
      about: <AboutPage setActivePage={setActivePage} />,
      contact: <ContactPage />
    };

    return pages[displayPage] || pages.home;
  }, [displayPage, consoleLine]);

  return (
    <>
      <div className="noise" />
      <div className="scan" />
      <div className="cursor" />
      <div className="vertical-code">
        automation / ai assistant / business operating system / human-ready decisions
      </div>

      <PageTransition activePage={activePage} isSwitching={isSwitching} />

      <Header activePage={activePage} setActivePage={setActivePage} />

      {page}

      <Footer setActivePage={setActivePage} />
    </>
  );
}