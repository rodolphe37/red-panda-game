import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { networkInterfaces } from 'node:os'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// La version affichée dans le jeu vient de package.json : une seule source.
const pkgPath = fileURLToPath(new URL('./package.json', import.meta.url))
const { version } = JSON.parse(readFileSync(pkgPath, 'utf8'))

/** En développement, un changement de version dans package.json relance le serveur pour que l'écran l'affiche. */
const restartOnVersionChange: Plugin = {
  name: 'restart-on-version-change',
  configureServer(server) {
    server.watcher.add(pkgPath)
    server.watcher.on('change', file => { if (file === pkgPath) void server.restart() })
  },
}

/**
 * `npm run dev:tel:https` : le test sur téléphone en https, pour les fonctions réservées aux adresses sûres (écran qui
 * reste allumé, src/game/wakeLock.ts). Le certificat est fabriqué ici avec openssl, au nom de l'adresse Wi-Fi de
 * l'ordinateur : le téléphone affiche un avertissement à accepter, ou bien on installe le certificat sur le téléphone
 * (README, « Essayer sur un téléphone »). Un certificat tout fait, au nom d'un autre site, est refusé par l'iPhone.
 * Refait quand l'adresse Wi-Fi change ou au bout de dix mois. Dossier `certificat-test/`, jamais publié.
 */
const certDir = fileURLToPath(new URL('./certificat-test/', import.meta.url))
const certFile = certDir + 'red-panda-test.crt'
function testCertificate() {
  const keyFile = certDir + 'cle.pem'
  const memoFile = certDir + 'adresses.txt'
  const ips = Object.values(networkInterfaces()).flat().filter(n => n?.family === 'IPv4' && !n.internal).map(n => n!.address).sort()
  const names = ['127.0.0.1', ...ips].map(ip => `IP:${ip}`).concat('DNS:localhost').join(',')
  const fresh = [keyFile, certFile, memoFile].every(f => existsSync(f))
    && readFileSync(memoFile, 'utf8') === names
    && Date.now() - statSync(certFile).mtimeMs < 300 * 24 * 3600 * 1000
  if (!fresh) {
    mkdirSync(certDir, { recursive: true })
    execFileSync('openssl', [
      'req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-sha256', '-days', '397',
      '-keyout', keyFile, '-out', certFile,
      '-subj', '/CN=Red Panda - test local',
      '-addext', `subjectAltName=${names}`,
      '-addext', 'basicConstraints=critical,CA:TRUE',
      '-addext', 'keyUsage=critical,digitalSignature,keyEncipherment,keyCertSign',
      '-addext', 'extendedKeyUsage=serverAuth',
    ], { stdio: 'ignore' })
    writeFileSync(memoFile, names)
  }
  return { key: readFileSync(keyFile), cert: readFileSync(certFile) }
}

/** En développement, `/certificat-test.crt` donne le certificat au téléphone, pour l'installer (adresse http de `dev:tel`). */
const serveTestCertificate: Plugin = {
  name: 'serve-test-certificate',
  configureServer(server) {
    server.middlewares.use('/certificat-test.crt', (_req, res) => {
      if (!existsSync(certFile)) { res.statusCode = 404; res.end('Lancer une fois : npm run dev:tel:https'); return }
      res.setHeader('Content-Type', 'application/x-x509-ca-cert')
      res.setHeader('Content-Disposition', 'attachment; filename="red-panda-test.crt"')
      res.end(readFileSync(certFile))
    })
  },
}

/**
 * Version de développement (panda-dev) : construite avec APP_FLAVOR=dev (build arg du conteneur, réglé dans son .env),
 * elle porte un autre nom (« Nima DEV ») et des icônes à bandeau « DEV » (dev-icons/, `node scripts/make-dev-icons.mjs`),
 * pour la distinguer de la version des joueurs une fois installée. Sans APP_FLAVOR, rien ne change.
 */
const flavor = process.env.APP_FLAVOR === 'dev' ? 'dev' : ''
const DEV_ICONS = ['apple-touch-icon.png', 'pwa-192.png', 'pwa-512.png', 'pwa-maskable-512.png', 'pwa-monochrome-512.png']
const devFlavor: Plugin = {
  name: 'dev-flavor',
  apply: () => flavor === 'dev',
  transformIndexHtml: html => html
    .replace('<meta name="apple-mobile-web-app-title" content="Nima" />', '<meta name="apple-mobile-web-app-title" content="Nima DEV" />')
    .replace('<title>Nima &amp; the Lost Lanterns</title>', '<title>Nima DEV</title>'),
  // Avant le service worker (closeBundle de vite-plugin-pwa) : il garde les icônes et le manifeste de dev.
  writeBundle(options) {
    const out = options.dir!
    for (const icon of DEV_ICONS) copyFileSync(fileURLToPath(new URL(`./dev-icons/${icon}`, import.meta.url)), `${out}/${icon}`)
    const manifest = JSON.parse(readFileSync(`${out}/manifest.webmanifest`, 'utf8'))
    manifest.name = 'Nima & the Lost Lanterns (dev)'
    manifest.short_name = 'Nima DEV'
    writeFileSync(`${out}/manifest.webmanifest`, JSON.stringify(manifest, null, 2) + '\n')
  },
}

// https://vite.dev/config/
/** Avertit si un morceau du jeu (hors moteur Phaser) dépasse 500 ko : la limite habituelle, gardée pour notre code. */
const chunkSizeGuard: Plugin = {
  name: 'chunk-size-guard',
  apply: 'build',
  generateBundle(_options, bundle) {
    for (const file of Object.values(bundle)) {
      if (file.type === 'chunk' && file.name !== 'phaser' && file.code.length > 500 * 1024) {
        this.warn(`${file.fileName} : ${Math.round(file.code.length / 1024)} ko, plus de 500 ko de code du jeu`)
      }
    }
  },
}

export default defineConfig({
  plugins: [
    chunkSizeGuard,
    devFlavor,
    react(),
    restartOnVersionChange,
    serveTestCertificate,
    VitePWA({
      // Service worker écrit à la main (src/sw.ts) : tout le jeu est gardé sur l'appareil pour se jouer sans réseau.
      // Il n'existe que dans la version construite ; l'enregistrement est fait par src/game/appUpdate.ts.
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      injectRegister: false,
      // Le manifeste d'installation est écrit à la main : public/manifest.webmanifest.
      manifest: false,
      injectManifest: {
        globPatterns: ['**/*.{js,css,html,svg,png,webp,json,m4a,webmanifest,woff2}'],
        // Les sources des sons ne servent qu'à la préparation.
        globIgnores: ['**/audio/sources.json'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        // Par défaut, tout ce qui est sous assets/ passe pour un fichier à nom haché, gardé sans numéro de révision : or nos
        // images, sons et leur manifeste (public/assets/) gardent le même nom d'une version à l'autre. Sans révision, un
        // appareil qui avait déjà le jeu gardait l'ancien manifeste et les anciennes images (mur de la 0.53.0 introuvable).
        // Seuls le code et les styles construits par Vite ont un nom haché (index-AbCd1234.js).
        dontCacheBustURLsMatching: /^assets\/[\w-]+-[\w-]{8}\.(js|css)$/,
      },
    }),
  ],
  define: { __APP_VERSION__: JSON.stringify(version), __APP_FLAVOR__: JSON.stringify(flavor) },
  build: {
    rolldownOptions: {
      // Phaser (un seul fichier déjà compacté de 1,4 Mo) dans son propre morceau : une mise à jour du jeu ne fait plus
      // retélécharger le moteur, qui reste en cache tant que sa version ne change pas.
      output: { codeSplitting: { groups: [{ name: 'phaser', test: /node_modules[\\/]phaser[\\/]/ }] } },
    },
    // Seul le moteur dépasse 500 ko, et il ne se découpe pas ; le code du jeu reste surveillé par chunkSizeGuard.
    chunkSizeWarningLimit: 1500,
  },
  // Le petit serveur du jeu (server/, `npm run server`) : sauvegarde en ligne et rappel du jour, sur la même origine.
  server: {
    ...(process.env.VITE_TEL === 'https' ? { https: testCertificate() } : {}),
    proxy: { '/api': 'http://localhost:8788' },
  },
  preview: { proxy: { '/api': 'http://localhost:8788' } },
  // `npm run dev:tel` (test sur téléphone, même Wi-Fi) tourne à côté du serveur habituel : chacun son cache.
  cacheDir: process.env.VITE_TEL === 'https' ? 'node_modules/.vite-tel-https' : process.env.VITE_TEL ? 'node_modules/.vite-tel' : 'node_modules/.vite',
})
