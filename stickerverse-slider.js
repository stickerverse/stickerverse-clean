// Stickerverse Image Slider - Custom Implementation
// Based on voyage slider design with Stickerverse branding

console.clear();

// -------------------------------------------------
// ------------------ Utilities --------------------
// -------------------------------------------------

// Math utilities
const wrap = (n, max) => (n + max) % max;
const lerp = (a, b, t) => a + (b - a) * t;

// DOM utilities
const isHTMLElement = (el) => el instanceof HTMLElement;

const genId = (() => {
	let count = 0;
	return () => {
		return (count++).toString();
	};
})();

class Raf {
	constructor() {
		this.rafId = 0;
		this.raf = this.raf.bind(this);
		this.callbacks = [];

		this.start();
	}

	start() {
		this.raf();
	}

	stop() {
		cancelAnimationFrame(this.rafId);
	}

	raf() {
		this.callbacks.forEach(({ callback, id }) => callback({ id }));
		this.rafId = requestAnimationFrame(this.raf);
	}

	add(callback, id) {
		this.callbacks.push({ callback, id: id || genId() });
	}

	remove(id) {
		this.callbacks = this.callbacks.filter((callback) => callback.id !== id);
	}
}

class Vec2 {
	constructor(x = 0, y = 0) {
		this.x = x;
		this.y = y;
	}

	set(x, y) {
		this.x = x;
		this.y = y;
	}

	lerp(v, t) {
		this.x = lerp(this.x, v.x, t);
		this.y = lerp(this.y, v.y, t);
	}
}

const vec2 = (x = 0, y = 0) => new Vec2(x, y);

function tilt(node, options) {
	let { trigger, target } = resolveOptions(node, options);

	let lerpAmount = 0.06;

	const rotDeg = { current: vec2(), target: vec2() };
	const bgPos = { current: vec2(), target: vec2() };

	const update = (newOptions) => {
		destroy();
		({ trigger, target } = resolveOptions(node, newOptions));
		init();
	};

	let rafId;

	function ticker({ id }) {
		rafId = id;

		rotDeg.current.lerp(rotDeg.target, lerpAmount);
		bgPos.current.lerp(bgPos.target, lerpAmount);

		for (const el of target) {
			el.style.setProperty("--rotX", rotDeg.current.y.toFixed(2) + "deg");
			el.style.setProperty("--rotY", rotDeg.current.x.toFixed(2) + "deg");

			el.style.setProperty("--bgPosX", bgPos.current.x.toFixed(2) + "%");
			el.style.setProperty("--bgPosY", bgPos.current.y.toFixed(2) + "%");
		}
	}

	const onMouseMove = ({ offsetX, offsetY }) => {
		lerpAmount = 0.1;

		for (const el of target) {
			const ox = (offsetX - el.clientWidth * 0.5) / (Math.PI * 3);
			const oy = -(offsetY - el.clientHeight * 0.5) / (Math.PI * 4);

			rotDeg.target.set(ox, oy);
			bgPos.target.set(-ox * 0.3, oy * 0.3);
		}
	};

	const onMouseLeave = () => {
		lerpAmount = 0.06;

		rotDeg.target.set(0, 0);
		bgPos.target.set(0, 0);
	};

	const addListeners = () => {
		trigger.addEventListener("mousemove", onMouseMove);
		trigger.addEventListener("mouseleave", onMouseLeave);
	};

	const removeListeners = () => {
		trigger.removeEventListener("mousemove", onMouseMove);
		trigger.removeEventListener("mouseleave", onMouseLeave);
	};

	const init = () => {
		addListeners();
		raf.add(ticker);
	};

	const destroy = () => {
		removeListeners();
		raf.remove(rafId);
	};

	init();

	return { destroy, update };
}

function resolveOptions(node, options) {
	return {
		trigger: options?.trigger ?? node,
		target: options?.target
			? Array.isArray(options.target)
				? options.target
				: [options.target]
			: [node]
	};
}

// -----------------------------------------------------

// Global Raf Instance
const raf = new Raf();

function init() {
	const loader = document.querySelector(".stickerverse-slider-loader");

	const slides = [...document.querySelectorAll(".stickerverse-slide")];
	const slidesInfo = [...document.querySelectorAll(".stickerverse-slide-info")];

	const buttons = {
		prev: document.querySelector(".stickerverse-slider--btn__prev"),
		next: document.querySelector(".stickerverse-slider--btn__next")
	};

	if (loader) {
		loader.style.opacity = 0;
		loader.style.pointerEvents = "none";
	}

	slides.forEach((slide, i) => {
		const slideInner = slide.querySelector(".stickerverse-slide__inner");
		const slideInfoInner = slidesInfo[i]?.querySelector(".stickerverse-slide-info__inner");

		if (slideInner && slideInfoInner) {
			tilt(slide, { target: [slideInner, slideInfoInner] });
		}
	});

	if (buttons.prev && buttons.next) {
		buttons.prev.addEventListener("click", change(-1));
		buttons.next.addEventListener("click", change(1));
	}
}

function setup() {
	const loaderText = document.querySelector(".stickerverse-loader__text");

	const images = [...document.querySelectorAll(".stickerverse-slider img")];
	const totalImages = images.length;
	let loadedImages = 0;
	let progress = {
		current: 0,
		target: 0
	};

	if (totalImages === 0) {
		init();
		return;
	}

	// Update progress target
	images.forEach((image) => {
		const checkLoaded = () => {
			if (image.complete || image.naturalWidth > 0) {
				loadedImages++;
				progress.target = loadedImages / totalImages;
			} else {
				setTimeout(checkLoaded, 100);
			}
		};
		
		if (image.complete) {
			checkLoaded();
		} else {
			image.addEventListener('load', checkLoaded);
			image.addEventListener('error', checkLoaded);
		}
	});

	// Lerp progress current to progress target
	raf.add(({ id }) => {
		progress.current = lerp(progress.current, progress.target, 0.06);

		const progressPercent = Math.round(progress.current * 100);
		if (loaderText) {
			loaderText.textContent = `${progressPercent}%`;
		}

		// Hide loader when progress is 100%
		if (progressPercent === 100) {
			init();

			// Remove raf callback when progress is 100%
			raf.remove(id);
		}
	});
}

function change(direction) {
	return () => {
		let current = {
			slide: document.querySelector(".stickerverse-slide[data-current]"),
			slideInfo: document.querySelector(".stickerverse-slide-info[data-current]"),
			slideBg: document.querySelector(".stickerverse-slide__bg[data-current]")
		};
		let previous = {
			slide: document.querySelector(".stickerverse-slide[data-previous]"),
			slideInfo: document.querySelector(".stickerverse-slide-info[data-previous]"),
			slideBg: document.querySelector(".stickerverse-slide__bg[data-previous]")
		};
		let next = {
			slide: document.querySelector(".stickerverse-slide[data-next]"),
			slideInfo: document.querySelector(".stickerverse-slide-info[data-next]"),
			slideBg: document.querySelector(".stickerverse-slide__bg[data-next]")
		};

		Object.values(current).forEach((el) => el && el.removeAttribute("data-current"));
		Object.values(previous).forEach((el) => el && el.removeAttribute("data-previous"));
		Object.values(next).forEach((el) => el && el.removeAttribute("data-next"));

		if (direction === 1) {
			let temp = current;
			current = next;
			next = previous;
			previous = temp;

			if (current.slide) current.slide.style.zIndex = "20";
			if (previous.slide) previous.slide.style.zIndex = "30";
			if (next.slide) next.slide.style.zIndex = "10";
		} else if (direction === -1) {
			let temp = current;
			current = previous;
			previous = next;
			next = temp;

			if (current.slide) current.slide.style.zIndex = "20";
			if (previous.slide) previous.slide.style.zIndex = "10";
			if (next.slide) next.slide.style.zIndex = "30";
		}

		Object.values(current).forEach((el) => el && el.setAttribute("data-current", ""));
		Object.values(previous).forEach((el) => el && el.setAttribute("data-previous", ""));
		Object.values(next).forEach((el) => el && el.setAttribute("data-next", ""));
	};
}

// Auto-initialize after Next.js finishes loading
console.log('Stickerverse slider script loaded!');

function waitForNextJS() {
	// Wait for Next.js to finish rendering, then inject our slider
	setTimeout(() => {
		console.log('Checking if Next.js has finished loading...');
		
		// Look for a Next.js indicator that it's done loading
		const nextIndicator = document.querySelector('[data-next-head]') || 
							  document.querySelector('.jsx-c7c892e1b4771724') ||
							  document.querySelector('main');
		
		if (nextIndicator) {
			console.log('Next.js detected, injecting slider...');
			injectSliderHTML();
			setup();
		} else {
			console.log('Next.js not ready, retrying...');
			waitForNextJS();
		}
	}, 500);
}

function injectSliderHTML() {
	// Find the brands section
	const brandsSection = Array.from(document.querySelectorAll('section.jsx-c7c892e1b4771724')).find(section => 
		section.querySelector('.brand-float-1')
	);
	
	if (brandsSection && !document.querySelector('.stickerverse-slider')) {
		console.log('Injecting slider HTML...');
		
		// Create slider section
		const sliderSection = document.createElement('section');
		sliderSection.className = 'jsx-c7c892e1b4771724 py-8 relative';
		sliderSection.innerHTML = `
		<div class="jsx-c7c892e1b4771724 w-[95%] md:w-[90%] xl:w-[95%] 2xl:w-[75%] mx-auto px-4">
			<!-- Section Header -->
			<div class="text-center mb-8">
				<div style="background:rgba(255, 255, 255, 0.05);border:1px solid rgba(255, 255, 255, 0.1);box-shadow:0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1);backdrop-filter:blur(12px)" class="jsx-c7c892e1b4771724 px-4 py-1.5 rounded-full text-center text-sm text-gray-300 inline-block mb-4">
					Our Work in Action
				</div>
				<h2 class="text-2xl md:text-3xl font-bold text-white mb-2">Stickers That Make an Impact</h2>
				<p class="text-gray-300 text-base">See how our premium stickers transform brands and spaces worldwide</p>
			</div>

			<!-- Slider Container -->
			<div class="stickerverse-slider">
				<button class="stickerverse-slider--btn stickerverse-slider--btn__prev">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<path d="m15 18-6-6 6-6" />
					</svg>
				</button>

				<div class="stickerverse-slides__wrapper">
					<div class="stickerverse-slides">
						
						<!-- Slide 1 -->
						<div class="stickerverse-slide" data-current>
							<div class="stickerverse-slide__inner">
								<div class="stickerverse-slide--image__wrapper">
									<img class="stickerverse-slide--image" src="https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628948/stickerverseHelmet_atrvi7.webp" alt="Premium Vinyl Stickers on Helmet" />
								</div>
							</div>
						</div>
						<div class="stickerverse-slide__bg" style="--bg: url(https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628948/stickerverseHelmet_atrvi7.webp); --dir: 0" data-current></div>

						<!-- Slide 2 -->
						<div class="stickerverse-slide" data-next>
							<div class="stickerverse-slide__inner">
								<div class="stickerverse-slide--image__wrapper">
									<img class="stickerverse-slide--image" src="https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628951/stickerverseBottle_m6rxb5.webp" alt="Waterproof Stickers on Water Bottle" />
								</div>
							</div>
						</div>
						<div class="stickerverse-slide__bg" style="--bg: url(https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628951/stickerverseBottle_m6rxb5.webp); --dir: 1" data-next></div>

						<!-- Slide 3 -->
						<div class="stickerverse-slide" data-previous>
							<div class="stickerverse-slide__inner">
								<div class="stickerverse-slide--image__wrapper">
									<img class="stickerverse-slide--image" src="https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628956/stickerverseBoard_150b2de5-5194-4773-b983-0a4f746602a4_cox6gj.webp" alt="Custom Stickers on Skateboard" />
								</div>
							</div>
						</div>
						<div class="stickerverse-slide__bg" style="--bg: url(https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628956/stickerverseBoard_150b2de5-5194-4773-b983-0a4f746602a4_cox6gj.webp); --dir: -1" data-previous></div>
					</div>
					
					<div class="stickerverse-slides--infos">
						<!-- Slide Info 1 -->
						<div class="stickerverse-slide-info" data-current>
							<div class="stickerverse-slide-info__inner">
								<div class="stickerverse-slide-info--text__wrapper">
									<div data-title class="stickerverse-slide-info--text">
										<span>Premium Quality</span>
									</div>
									<div data-subtitle class="stickerverse-slide-info--text">
										<span>Vinyl Stickers</span>
									</div>
									<div data-description class="stickerverse-slide-info--text">
										<span>Durable, weather-resistant protection</span>
									</div>
								</div>
							</div>
						</div>

						<!-- Slide Info 2 -->
						<div class="stickerverse-slide-info" data-next>
							<div class="stickerverse-slide-info__inner">
								<div class="stickerverse-slide-info--text__wrapper">
									<div data-title class="stickerverse-slide-info--text">
										<span>Waterproof</span>
									</div>
									<div data-subtitle class="stickerverse-slide-info--text">
										<span>Dishwasher Safe</span>
									</div>
									<div data-description class="stickerverse-slide-info--text">
										<span>Perfect for water bottles & outdoor gear</span>
									</div>
								</div>
							</div>
						</div>

						<!-- Slide Info 3 -->
						<div class="stickerverse-slide-info" data-previous>
							<div class="stickerverse-slide-info__inner">
								<div class="stickerverse-slide-info--text__wrapper">
									<div data-title class="stickerverse-slide-info--text">
										<span>Street Ready</span>
									</div>
									<div data-subtitle class="stickerverse-slide-info--text">
										<span>Action Sports</span>
									</div>
									<div data-description class="stickerverse-slide-info--text">
										<span>Built to withstand extreme conditions</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>

				<button class="stickerverse-slider--btn stickerverse-slider--btn__next">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<path d="m9 18 6-6-6-6" />
					</svg>
				</button>
			</div>

			<div class="stickerverse-slider-loader">
				<span class="stickerverse-loader__text">0%</span>
			</div>
		</div>
		`;
		
		// Insert after brands section
		brandsSection.parentNode.insertBefore(sliderSection, brandsSection.nextSibling);
		console.log('Slider HTML injected successfully!');
	} else {
		console.log('Brands section not found or slider already exists');
	}
}

// Start waiting for Next.js
if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', waitForNextJS);
} else {
	waitForNextJS();
} 