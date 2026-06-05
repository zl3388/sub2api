export default function IframeTestPage() {
  return (
    <main className="iframe-test-shell">
      <script
        dangerouslySetInnerHTML={{
          __html: `
(() => {
  const apply = () => {
    const iframe = document.querySelector('[data-iframe-preview]')
    const label = document.querySelector('[data-parent-origin-label]')
    const params = new URLSearchParams(location.search)
    const explicitParentOrigin = params.get('parentOrigin') || params.get('parent_origin')
    const parentOrigin = explicitParentOrigin || location.origin
    if (label) label.textContent = parentOrigin
    if (iframe) {
      const src = explicitParentOrigin ? '../zh/?parentOrigin=' + encodeURIComponent(parentOrigin) : '../zh/'
      iframe.referrerPolicy = explicitParentOrigin ? 'no-referrer' : 'strict-origin-when-cross-origin'
      if (iframe.getAttribute('src') !== src) iframe.setAttribute('src', src)
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply, { once: true })
  else apply()
})()
`,
        }}
      />
      <section className="iframe-test-panel">
        <p className="iframe-test-kicker">IFRAME INTEGRATION TEST</p>
        <h1>51Token embedded page test</h1>
        <p>
          This route embeds the static landing page in an iframe so local dev can reproduce the same behavior as the
          deployed parent page. Use the controls inside the iframe, not this parent panel.
        </p>
        <div className="iframe-test-grid">
          <article>
            <strong>1</strong>
            <span>Theme toggle should switch dark/light inside the iframe.</span>
          </article>
          <article>
            <strong>2</strong>
            <span>Language menu should open and switch between /zh/ and /en/ inside the iframe.</span>
          </article>
          <article>
            <strong>3</strong>
            <span>Terms / Privacy / SLA buttons should open modal dialogs inside the iframe.</span>
          </article>
          <article>
            <strong>4</strong>
            <span>Any /login CTA should navigate the top window, using parent origin: <b data-parent-origin-label /></span>
          </article>
        </div>
        <p>
          By default this page tests the real <code>document.referrer</code> path. To simulate a different production
          parent explicitly, open <code>/iframe-test/?parentOrigin=https://mysite.xyz</code>. In that mode the iframe
          disables referrer and loads <code>/zh/?parentOrigin=https%3A%2F%2Fmysite.xyz</code>, so clicking login should
          leave the iframe and navigate the top window to <code>https://mysite.xyz/login</code>.
        </p>
      </section>

      <section className="iframe-stage">
        <div className="iframe-device-bar">
          <span>Parent route: /iframe-test/</span>
          <span>Iframe src: /zh/?parentOrigin=...</span>
        </div>
        <iframe
          title="51Token embedded landing page"
          src="../zh/"
          className="iframe-preview"
          data-iframe-preview
          allow="clipboard-write"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </section>
    </main>
  )
}
