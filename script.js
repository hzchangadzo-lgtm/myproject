
// Small site JS: active nav highlighting and contact form handling
(function(){
	'use strict';

	// Helper: get filename
	function currentPage(){
		return window.location.pathname.split('/').pop() || 'index.html';
	}

	// Highlight active nav link based on filename
	function highlightNav(){
		const links = document.querySelectorAll('nav a');
		const page = currentPage();
		links.forEach(a => {
			const href = a.getAttribute('href');
			if(!href) return;
			if(href === page || (href === 'index.html' && page === '')){
				a.classList.add('active');
				a.setAttribute('aria-current','page');
			} else {
				a.classList.remove('active');
				a.removeAttribute('aria-current');
			}
		});
	}

	// Build and open mailto: link from form data
	function wireContactForm(){
		const form = document.getElementById('contact-form');
		if(!form) return;
		form.addEventListener('submit', function(e){
			e.preventDefault();
			const name = form.querySelector('#name');
			const email = form.querySelector('#email');
			const phone = form.querySelector('#phone');
			const subject = form.querySelector('#subject');
			const message = form.querySelector('#message');

			if(!name.value.trim() || !email.value.trim() || !message.value.trim()){
				showMessage('Please fill in the required fields (name, email, message).', false);
				return;
			}

			const recipient = form.dataset.recipient || 'hzchangadzo@gmail.com';
			const mailSubject = encodeURIComponent((subject && subject.value.trim()) ? subject.value.trim() : 'Contact from portfolio');
			const bodyLines = [
				`Name: ${name.value.trim()}`,
				`Email: ${email.value.trim()}`,
				`Phone: ${phone.value.trim()}`,
				'',
				message.value.trim()
			];
			const mailBody = encodeURIComponent(bodyLines.join('\n'));
			const mailto = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;

			// Open user's email client with the prefilled message
			window.location.href = mailto;
			showMessage('Your email client should open shortly. If it does not, copy the message and send to ' + recipient + '.', true);
		});
	}

	function showMessage(text, success){
		let container = document.querySelector('.form-success');
		if(container) container.remove();
		container = document.createElement('div');
		container.className = 'form-success';
		container.textContent = text;
		const form = document.getElementById('contact-form');
		if(form) form.appendChild(container);
		setTimeout(()=>{container && container.remove()}, 8000);
	}

	// Scroll reveal: add .visible to elements with .reveal when they enter viewport
	function revealOnScroll(){
		const reveals = document.querySelectorAll('.reveal');
		const viewport = window.innerHeight;
		reveals.forEach(el => {
			const rect = el.getBoundingClientRect();
			if(rect.top <= viewport * 0.85){
				el.classList.add('visible');
			}
		});
	}

	// Header shrink on scroll
	function headerOnScroll(){
		const header = document.querySelector('header');
		if(!header) return;
		if(window.scrollY > 24) header.classList.add('scrolled'); else header.classList.remove('scrolled');
	}

	// small performance: throttle scroll handlers
	function onScrollThrottled(){
		if(window._scrollTimeout) return;
		window._scrollTimeout = setTimeout(()=>{
			revealOnScroll();
			headerOnScroll();
			window._scrollTimeout = null;
		}, 120);
	}

	// init
	document.addEventListener('DOMContentLoaded', function(){
		highlightNav();
		wireContactForm();
		revealOnScroll();
		headerOnScroll();
		window.addEventListener('scroll', onScrollThrottled, {passive:true});
		// gentle animation for hovering via CSS; no JS needed
	});

})();
