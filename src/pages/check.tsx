import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

const REPO = 'https://github.com/OneKashLabs/KashPass';
const RELEASES = `${REPO}/releases`;
const DESIGN = `${REPO}/blob/main/docs/SECURITY_DESIGN.md`;
const THREATS = `${REPO}/blob/main/docs/THREAT_MODEL.md`;
const PERMISSION_TEST = `${REPO}/blob/main/app/src/test/kotlin/org/onekash/kashpass/ManifestPermissionsTest.kt`;
const CERT = 'd4b7d39c9fad189bc417c64411005ebd5f781af23d7462c1c0991c5edd044fe0';

export default function Check(): ReactNode {
  return (
    <Layout
      title="How to verify KashPass"
      description="How to check KashPass: no internet permission, a signed and reproducible APK, saves tested with KeePass 2, and a published threat model.">
      <header className="kp-pagehead">
        <div className="container">
          <Heading as="h1">Check it yourself</Heading>
          <p>How to check the APK, the source code and the tests.</p>
        </div>
      </header>
      <main className="kp-section">
        <div className="container kp-notes">
          <Heading as="h2">No internet access</Heading>
          <p>
            KashPass doesn’t request Android’s internet permission, so Android blocks its network connections.
            List what an APK from <Link href={RELEASES}>GitHub Releases</Link> requests with <code>aapt2</code>{' '}
            from the Android SDK build tools:
          </p>
          <pre>
            <code>aapt2 dump permissions kashpass-X.Y.Z.apk</code>
          </pre>
          <pre>
            <code>
              {`uses-permission: name='android.permission.HIDE_OVERLAY_WINDOWS'
uses-permission: name='android.permission.USE_BIOMETRIC'
uses-permission: name='android.permission.CAMERA'
permission: org.onekash.kashpass.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION
uses-permission: name='org.onekash.kashpass.DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION'`}
            </code>
          </pre>
          <p>
            <code>USE_BIOMETRIC</code> is for fingerprint or face unlock and <code>HIDE_OVERLAY_WINDOWS</code>{' '}
            hides other apps’ overlays. <code>CAMERA</code> is for scanning a one-time code’s QR code; KashPass
            asks for it when you tap Scan QR code. AndroidX defines <code>DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION</code>{' '}
            so that only KashPass can send to its own receivers. A{' '}
            <Link href={PERMISSION_TEST}>test</Link> runs before each release build and fails if the app requests
            any other permission.
          </p>

          <Heading as="h2">The signing certificate</Heading>
          <p>
            <code>apksigner verify --print-certs kashpass-X.Y.Z.apk</code> prints the signing certificate’s
            SHA-256 digest, which must be:
          </p>
          <pre>
            <code>{CERT}</code>
          </pre>
          <p>
            On a phone, <Link href="https://github.com/soupslurpr/AppVerifier">AppVerifier</Link> shows the same
            digest for KashPass installed from GitHub. The Google Play version has Google Play’s certificate.
          </p>

          <Heading as="h2">The APK is built from the published source</Heading>
          <p>
            Build the release tag with JDK 21 and Android SDK platform 37. Put the SDK path in{' '}
            <code>local.properties</code> as <code>sdk.dir</code>:
          </p>
          <pre>
            <code>
              {`git clone --branch vX.Y.Z https://github.com/OneKashLabs/KashPass.git
cd KashPass
./gradlew assembleRelease`}
            </code>
          </pre>
          <p>
            The APK it builds contains the same files as the release APK, byte for byte; only the signature
            differs. Copy the release APK into the KashPass folder, then:
          </p>
          <pre>
            <code>
              {`mkdir release built
unzip -q kashpass-X.Y.Z.apk -d release
unzip -q app/build/outputs/apk/release/app-release-unsigned.apk -d built
diff -r release built && echo same`}
            </code>
          </pre>

          <Heading as="h2">Saves open in KeePass 2</Heading>
          <p>
            Before each release that changes the vault code, tests run KeePass 2’s own library, built from the
            source keepass.info publishes. It opens every file KashPass saves in the tests, after each kind of
            edit, and must read the same content, apart from two known differences. Before each release,
            KeePass 2 on a Windows PC also opens KashPass’s save of each test vault, adds an entry and saves
            it, and KashPass must open the result. The scripts that run KeePass 2 aren’t published, so
            you can’t rerun these tests; <Link href={DESIGN}>How KashPass is built and tested</Link> describes
            them. You can also save a vault in KashPass and open it in KeePass 2.
          </p>

          <Heading as="h2">Its own KDBX and crypto code</Heading>
          <p>
            KashPass reads and writes KDBX with its own code. AES, SHA-1, SHA-256, SHA-512, compression
            and random numbers come from Android. The primitives KashPass implements are tested against published test vectors (RFCs,
            eSTREAM, the Argon2 reference implementation) and against vaults KeePass 2 wrote. <Link href={DESIGN}>The security design</Link>{' '}
            explains why KashPass uses its own code and lists each test.
          </p>

          <Heading as="h2">Threat model</Heading>
          <p>
            The <Link href={THREATS}>threat model</Link> lists each threat, what KashPass does about it, and the
            risks it accepts. Out of scope: root, malware with device-admin access, apps with
            accessibility access on Android 12 and 13 or falsely declared as accessibility tools, memory
            forensics, a compromised computer running KeePass 2, the storage service’s own security, and
            a weak master password.
          </p>

          <Heading as="h2">Security review</Heading>
          <p>
            No outside security review has checked KashPass’s code. To report a vulnerability,
            follow the <Link href={`${REPO}/blob/main/SECURITY.md`}>security policy</Link>.
          </p>
        </div>
      </main>
    </Layout>
  );
}
