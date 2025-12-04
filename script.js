// IntersectionObserver to add `.in-view` to elements with `.fade-section`
document.addEventListener('DOMContentLoaded', function () {
	const observerOptions = {
		root: null,
		// trigger when element is about 20% into the viewport from the bottom
		rootMargin: '0px 0px -20% 0px',
		threshold: 0.08
	};

	const obs = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			const el = entry.target;
			const delay = el.getAttribute('data-delay');
			if (entry.isIntersecting) {
				// apply delay if provided
				if (delay) el.style.transitionDelay = delay;
				el.classList.add('in-view');
			} else {
				// clear delay and remove class so animation can run again when re-entering
				el.style.transitionDelay = '';
				el.classList.remove('in-view');
			}
		});
	}, observerOptions);

	document.querySelectorAll('.fade-section').forEach(section => obs.observe(section));

	// If the page was opened with a hash (anchor), make the target visible immediately
	if (location.hash) {
		try {
			const target = document.querySelector(location.hash);
			if (target && target.classList.contains('fade-section')) {
				// ensure instant visibility for anchor navigation
				target.style.transitionDelay = '0ms';
				target.classList.add('in-view');
				obs.unobserve(target);
			}
		} catch (e) {
			// invalid selector in hash — ignore
		}
	}

	// Form submit -> show success modal on valid submit
	const orderForm = document.getElementById('order-form');
	const modal = document.getElementById('success-modal');
	if (orderForm && modal) {

		// Accessibility helpers for modal focus handling
		let lastFocused = null;

		function showModal() {
			lastFocused = document.activeElement;
			modal.setAttribute('aria-hidden', 'false');
			modal.classList.add('show');
			const closeBtn = modal.querySelector('.modal-close');
			closeBtn && closeBtn.focus();
			// trap focus inside modal
			document.addEventListener('focus', trapFocus, true);
		}

		function hideModal() {
			modal.classList.remove('show');
			modal.setAttribute('aria-hidden', 'true');
			document.removeEventListener('focus', trapFocus, true);
			if (lastFocused) lastFocused.focus();
		}

		function trapFocus(e) {
			if (!modal.contains(e.target)) {
				e.stopPropagation();
				modal.querySelector('.modal-close')?.focus();
			}
		}

		orderForm.addEventListener('submit', function (e) {
			// Use browser validation first
			if (!orderForm.checkValidity()) {
				orderForm.reportValidity();
				return; // let browser show messages
			}
			// Prevent actual navigation and show modal
			e.preventDefault();
			showModal();
			// Automatically hide after a short delay and reset form
			setTimeout(() => {
				hideModal();
				orderForm.reset();
			}, 1800);
		});

		// Close handlers
		modal.querySelector('.modal-close')?.addEventListener('click', () => { hideModal(); });

		modal.addEventListener('click', (ev) => { if (ev.target === modal) { hideModal(); } });

		document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') { hideModal(); } });
	}
});
