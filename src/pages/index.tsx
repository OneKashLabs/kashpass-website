import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

const RELEASES = 'https://github.com/OneKashLabs/KashPass/releases';
const PRIVACY = 'https://github.com/OneKashLabs/KashPass/blob/main/PRIVACY.md';
const CERT = 'd4b7d39c9fad189bc417c64411005ebd5f781af23d7462c1c0991c5edd044fe0';

type Shot = {img: string; alt: string; title: string; caption: string};

const SHOTS: Shot[] = [
  {
    img: '/img/app/search.webp',
    alt: 'Search results for "bank", with the match highlighted in each entry',
    title: 'Search',
    caption: 'Titles, user names, groups, URLs, notes, tags and custom fields. Passwords aren’t searched.',
  },
  {
    img: '/img/app/entry_sheet.webp',
    alt: 'An entry with a one-time code, its countdown and copy buttons',
    title: 'Copy',
    caption: 'Passwords, one-time codes and any other field. The copy clears after 30 seconds.',
  },
  {
    img: '/img/app/menu.webp',
    alt: 'The menu in the title: All entries, One-time codes, Expired and the groups, each with its number of entries',
    title: 'Browse groups',
    caption: 'Every group in one menu, with One-time codes and Expired.',
  },
  {
    img: '/img/app/vaults.webp',
    alt: 'The Switch vault list with three vaults: Passwords, Family and Work',
    title: 'Switch vaults',
    caption: 'Keep up to three. Swipe one to remove it.',
  },
  {
    img: '/img/app/setup_code.webp',
    alt: 'The editor with Two-step verification on: Scan QR code, Choose image and Enter key',
    title: 'Set up one-time codes',
    caption: 'Scan the QR code, choose an image or type the key.',
  },
  {
    img: '/img/app/codes.webp',
    alt: 'The three entries that have a one-time code',
    title: 'List your one-time codes',
    caption: 'Codes are hidden until you tap the eye icon.',
  },
  {
    img: '/img/app/attachment.webp',
    alt: 'A text attachment, recovery-codes.txt, with a copy button',
    title: 'Open text attachments',
    caption: 'Recovery codes, keys and notes, up to 1\u00a0MB.',
  },
  {
    img: '/img/app/previous.webp',
    alt: 'An entry with its two previous passwords and the dates they were replaced',
    title: 'Previous passwords',
    caption: 'Hidden until you tap the eye icon.',
  },
  {
    img: '/img/app/generate.webp',
    alt: 'The editor with a password of four words and the generator options open',
    title: 'Generate passwords',
    caption: '3 to 10 words, or 8 to 64 random characters.',
  },
  {
    img: '/img/app/tags.webp',
    alt: 'The editor with two tags on an entry and a list of the vault’s other tags',
    title: 'Tag entries',
    caption: 'Pick a tag from your vault or make a new one.',
  },
  {
    img: '/img/app/move.webp',
    alt: 'The editor’s group list, with New group at the end',
    title: 'Move entries',
    caption: 'Pick another group or make a new one.',
  },
  {
    img: '/img/app/conflict.webp',
    alt: 'Not saved: the vault changed since you opened it. Save as copy, Reload and lose my edits, or Keep editing',
    title: 'Keep both changes',
    caption: 'If the file changed on your computer, KashPass doesn’t overwrite it.',
  },
  {
    img: '/img/app/unlock_fingerprint.webp',
    alt: 'The lock screen with Unlock with fingerprint and Use password',
    title: 'Unlock with your fingerprint',
    caption: 'Off until you turn it on.',
  },
  {
    img: '/img/app/dark.webp',
    alt: 'The entry list in the dark theme',
    title: 'Dark theme',
    caption: 'Follows your phone’s setting.',
  },
  {
    img: '/img/app/about.webp',
    alt: 'About KashPass, with links to the source code, the issue tracker and the donate page',
    title: 'Open source',
    caption: 'Read the code or report a problem.',
  },
];

type Tile = {title: string; body: string};

const TILES: Tile[] = [
  {title: 'Unlock with your fingerprint', body: 'Or your face, if your phone’s face unlock is Class 3, Android’s strongest level. KashPass offers it after you type your password.'},
  {title: 'Keep up to three vaults', body: 'One is unlocked at a time. Switch on the lock screen or in Settings.'},
  {title: 'Use a key file', body: 'With your password, or on its own.'},
  {title: 'Locks by itself', body: 'When the screen turns off, and one minute after you leave the app.'},
  {title: 'No screenshots or screen recording', body: 'Other apps’ overlays are hidden while KashPass is open.'},
  {title: 'Keeps other apps from reading the screen', body: 'On Android 14 and later, only apps declared as accessibility tools can read KashPass’s screens. Any app with accessibility access can still read the text field you’re typing in.'},
];

function Hero(): ReactNode {
  return (
    <header className="kp-hero">
      <div className="container kp-hero__inner">
        <div>
          <Heading as="h1" className="kp-hero__title">
            Your KeePass vault,
            <br />
            on your phone.
          </Heading>
          <p className="kp-hero__lead">
            Works with KeePass 2. No internet access, and every save is checked.
          </p>
          <div className="kp-hero__cta">
            <Link className="kp-btn kp-btn--gold" to="/beta/">
              Join the Google Play beta
            </Link>
            <Link className="kp-btn kp-btn--line" href={RELEASES}>
              Download the APK
            </Link>
          </div>
          <p className="kp-hero__note">Free and open source. Android 12 or later.</p>
        </div>
        <div className="kp-hero__art">
          <div className="kp-phone kp-hero__back">
            <img src={useBaseUrl('/img/app/unlock_password.webp')} alt="" width={600} height={1333} />
          </div>
          <div className="kp-phone kp-hero__front">
            <img
              src={useBaseUrl('/img/app/browse_list.webp')}
              alt="KashPass entry list, sorted A to Z, with search at the bottom"
              fetchPriority="high"
              width={600}
              height={1333}
            />
          </div>
          <img className="kp-hero__kash" src={useBaseUrl('/img/kash/kash_happy_dark.webp')} alt="" />
        </div>
      </div>
    </header>
  );
}

function Privacy(): ReactNode {
  return (
    <section className="kp-privacy">
      <div className="container">
        <Heading as="h2">No internet permission.</Heading>
        <p>Android blocks KashPass from opening network connections. No accounts, analytics, ads or crash reporting.</p>
        <Link href={PRIVACY}>Privacy policy</Link>
        <span aria-hidden="true"> · </span>
        <Link to="/check/">Check it yourself</Link>
      </div>
    </section>
  );
}

type Step = {title: string; body: string};

const STEPS: Step[] = [
  {title: 'Keep the file in Google Drive', body: 'Or another storage app in Android’s file picker.'},
  {title: 'Open it in KashPass', body: 'Choose it once; KashPass remembers it.'},
  {title: 'Edit on either device', body: 'Let the sync finish before you switch.'},
];

function CheckedSaves(): ReactNode {
  return (
    <section className="kp-section kp-section--mist">
      <div className="container kp-split">
        <div>
          <Heading as="h2" className="kp-heading">
            Checked saves.
          </Heading>
          <ol className="kp-steps">
            <li>
              <Heading as="h3">Before writing</Heading>
              <p>
                KashPass reads the file again. If it changed since you opened it, nothing is written, and you
                choose: save your edits as a copy, reload, or keep editing.
              </p>
            </li>
            <li>
              <Heading as="h3">After writing</Heading>
              <p>
                KashPass reads the saved file back and decrypts it, with the same checks as when you unlock.
                If a check fails, KashPass reports a failed save and keeps your edits.
              </p>
            </li>
            <li>
              <Heading as="h3">Backups on the phone</Heading>
              <p>
                KashPass keeps an encrypted backup of the file from each open and save. If the file can’t be
                opened, the lock screen offers the newest good backup, read-only.
              </p>
            </li>
          </ol>
        </div>
        <div className="kp-phone">
          <img
            src={useBaseUrl('/img/app/backups.webp')}
            alt="Vault backups: three dated copies, the newest marked"
            width={600}
            height={1333}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function HowItWorks(): ReactNode {
  return (
    <section className="kp-section">
      <div className="container">
        <Heading as="h2" className="kp-heading">
          Use it with KeePass 2.
        </Heading>
        <ol className="kp-flow">
          {STEPS.map((s) => (
            <li key={s.title}>
              <Heading as="h3">{s.title}</Heading>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Shots(): ReactNode {
  return (
    <section className="kp-section kp-section--mist">
      <div className="container">
        <Heading as="h2" className="kp-heading">
          What it does.
        </Heading>
        <div className="kp-shots">
          {SHOTS.map((s) => (
            <figure className="kp-shot" key={s.img}>
              <div className="kp-phone">
                <img src={useBaseUrl(s.img)} alt={s.alt} width={600} height={1333} loading="lazy" />
              </div>
              <Heading as="h3">{s.title}</Heading>
              <p>{s.caption}</p>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tiles(): ReactNode {
  return (
    <section className="kp-section">
      <div className="container">
        <Heading as="h2" className="kp-heading">
          Unlocking and screen security.
        </Heading>
        <div className="kp-tiles">
          {TILES.map((t) => (
            <div className="kp-tile" key={t.title}>
              <Heading as="h3">{t.title}</Heading>
              <p>{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Get(): ReactNode {
  return (
    <section className="kp-section">
      <div className="container">
        <Heading as="h2" className="kp-heading" id="get">
          Get KashPass
        </Heading>
        <div className="kp-get">
          <div className="kp-get__item">
            <Heading as="h3">Google Play (beta)</Heading>
            <p>Join the test group, opt in, then install from Play.</p>
            <Link to="/beta/">Join the Google Play beta</Link>
          </div>
          <div className="kp-get__item">
            <Heading as="h3">GitHub</Heading>
            <p>A signed APK and its SHA-256 for each release.</p>
            <Link href={RELEASES}>Download the APK</Link>
          </div>
        </div>
        <p className="kp-cert">
          Signing certificate SHA-256 of the GitHub APK:
          <code>{CERT}</code>
          The Google Play version has a different certificate. To switch from one to the other, uninstall KashPass
          first.
        </p>
        <p className="kp-requires">
          Requires Android 12 or later and a KDBX 4 vault. KeePass 2.57 and later always save KDBX 4.
        </p>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Offline KeePass password manager for Android"
      description="KeePass for Android with no internet access. Opens your KDBX vault from Google Drive, checks every save, and works with KeePass 2. Free and open source.">
      <Hero />
      <main>
        <Privacy />
        <CheckedSaves />
        <HowItWorks />
        <Shots />
        <Tiles />
        <Get />
      </main>
    </Layout>
  );
}
