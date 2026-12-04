const siteFooterHTML = `
	<div class="footer-identity">
		<span class="footer-handle">siderilla</span>
		<span class="footer-dash">-</span>
		<span class="footer-tagline">full stack &amp; creative developer</span>
	</div>
	<div class="footer-actions">
		<div class="footer-contact">
			<button id="reveal-email" class="footer-btn">[ REVEAL_CONTACT ]</button>
			<a id="footer-email-link" class="footer-btn hidden" href="#"></a>
		</div>
		<div class="footer-social">
			<a href="https://www.linkedin.com/in/side-rilla" target="_blank" rel="noopener">[ LINKEDIN ]</a>
			<a href="https://github.com/siderilla" target="_blank" rel="noopener">[ GITHUB ]</a>
		</div>
	</div>
`

function injectFooter() {
	const container = document.getElementById('site-footer')
	if (!container) return
	container.innerHTML = siteFooterHTML

	const revealBtn = document.getElementById('reveal-email')
	const emailLink = document.getElementById('footer-email-link')

	revealBtn.addEventListener('click', () => {
		const user = 'hello.siderilla'
		const domain = 'proton.me'
		const address = `${user}@${domain}`

		emailLink.href = `mailto:${address}`
		emailLink.textContent = address
		emailLink.classList.remove('hidden')
		revealBtn.remove()
	})
}

document.addEventListener('DOMContentLoaded', injectFooter)
