// Bulletproof Stickerverse Slider - Survives Next.js Hydration
console.log('🚀 Bulletproof Stickerverse slider loading...');

// Slider functionality (same as before)
const wrap = (n, max) => (n + max) % max;
const lerp = (a, b, t) => a + (b - a) * t;

const genId = (() => {
	let count = 0;
	return () => (count++).toString();
})();

class Raf {
	constructor() {
		this.rafId = 0;
		this.raf = this.raf.bind(this);
		this.callbacks = [];
		this.start();
	}

	start() { this.raf(); }
	stop() { cancelAnimationFrame(this.rafId); }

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
	constructor(x = 0, y = 0) { this.x = x; this.y = y; }
	set(x, y) { this.x = x; this.y = y; }
	lerp(v, t) { this.x = lerp(this.x, v.x, t); this.y = lerp(this.y, v.y, t); }
}

const vec2 = (x = 0, y = 0) => new Vec2(x, y);

function tilt(node, options) {
	let { trigger, target } = resolveOptions(node, options);
	let lerpAmount = 0.06;
	const rotDeg = { current: vec2(), target: vec2() };
	const bgPos = { current: vec2(), target: vec2() };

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

	const init = () => { addListeners(); raf.add(ticker); };
	const destroy = () => { removeListeners(); raf.remove(rafId); };

	init();
	return { destroy };
}

function resolveOptions(node, options) {
	return {
		trigger: options?.trigger ?? node,
		target: options?.target ? (Array.isArray(options.target) ? options.target : [options.target]) : [node]
	};
}

// Global Raf Instance
const raf = new Raf();

// Persistent Slider Manager
class PersistentSlider {
	constructor() {
		this.isInjected = false;
		this.sliderInstances = [];
		this.observer = null;
		this.retryCount = 0;
		this.maxRetries = 50;
		
		console.log('🔄 Initializing persistent slider...');
		this.init();
	}

	init() {
		// Multi-pronged approach to survive Next.js
		this.waitForNextJSAndInject();
		this.setupMutationObserver();
		this.hookIntoNextRouter();
		this.setupPeriodicCheck();
	}

	waitForNextJSAndInject() {
		const checkAndInject = () => {
			if (this.retryCount >= this.maxRetries) {
				console.warn('⚠️ Max retries reached for slider injection');
				return;
			}

			this.retryCount++;
			
			// Look for Next.js completion indicators
			const indicators = [
				document.querySelector('[data-next-head]'),
				document.querySelector('.jsx-c7c892e1b4771724'),
				document.querySelector('main'),
				document.querySelector('#__next')
			].filter(Boolean);

			if (indicators.length > 0 && !this.isSliderPresent()) {
				console.log('✅ Next.js detected, attempting injection...');
				this.injectSlider();
			} else if (!this.isSliderPresent()) {
				console.log(`🔄 Retry ${this.retryCount}/${this.maxRetries} - waiting for Next.js...`);
				setTimeout(checkAndInject, 300);
			}
		};

		checkAndInject();
	}

	setupMutationObserver() {
		if (this.observer) return;

		this.observer = new MutationObserver((mutations) => {
			let shouldReinject = false;

			mutations.forEach((mutation) => {
				// Check if content was replaced/modified
				if (mutation.type === 'childList') {
					const removedNodes = Array.from(mutation.removedNodes);
					const hasSliderRemoved = removedNodes.some(node => 
						node.nodeType === 1 && 
						(node.classList?.contains('stickerverse-slider') || 
						 node.querySelector?.('.stickerverse-slider'))
					);

					if (hasSliderRemoved) {
						console.log('🚨 Slider removed by Next.js, flagging for re-injection');
						shouldReinject = true;
					}
				}
			});

			if (shouldReinject || !this.isSliderPresent()) {
				console.log('🔄 Re-injecting slider after DOM change');
				setTimeout(() => this.injectSlider(), 100);
			}
		});

		this.observer.observe(document.body, {
			childList: true,
			subtree: true,
			attributes: false
		});

		console.log('👁️ MutationObserver setup complete');
	}

	hookIntoNextRouter() {
		// Try to hook into Next.js router if available
		const checkRouter = () => {
			if (window.next?.router || window.__NEXT_DATA__) {
				console.log('🚀 Next.js router detected, setting up hooks');
				
				// Hook into pushState/replaceState if available
				if (typeof window.history !== 'undefined' && window.history.pushState) {
					const originalPushState = window.history.pushState;
					const originalReplaceState = window.history.replaceState;

					window.history.pushState = function(...args) {
						originalPushState.apply(this, args);
						setTimeout(() => window.persistentSlider?.injectSlider(), 500);
					};

					if (window.history.replaceState) {
						window.history.replaceState = function(...args) {
							originalReplaceState.apply(this, args);
							setTimeout(() => window.persistentSlider?.injectSlider(), 500);
						};
					}
				}

				// Hook into popstate
				window.addEventListener('popstate', () => {
					setTimeout(() => this.injectSlider(), 500);
				});
			} else {
				setTimeout(checkRouter, 1000);
			}
		};

		checkRouter();
	}

	setupPeriodicCheck() {
		// Fallback: periodic check every 5 seconds
		setInterval(() => {
			if (!this.isSliderPresent()) {
				console.log('🔄 Periodic check: slider missing, re-injecting');
				this.injectSlider();
			}
		}, 5000);
	}

	isSliderPresent() {
		return document.querySelector('.stickerverse-slider') !== null;
	}

	injectSlider() {
		if (this.isSliderPresent()) {
			console.log('✅ Slider already present, skipping injection');
			return;
		}

		// Find the brands section with more robust selectors
		const selectors = [
			'section:has(.brand-float-1)',
			'section .brand-float-1',
			'[class*="brand-float"]'
		];

		let brandsSection = null;
		for (let selector of selectors) {
			try {
				if (selector.includes(':has(')) {
					// Fallback for browsers that don't support :has()
					const sections = Array.from(document.querySelectorAll('section'));
					brandsSection = sections.find(section => section.querySelector('.brand-float-1'));
				} else {
					const element = document.querySelector(selector);
					if (element) {
						brandsSection = element.closest('section');
					}
				}
				if (brandsSection) break;
			} catch (e) {
				console.log(`Selector ${selector} not supported, trying next...`);
			}
		}

		if (!brandsSection) {
			console.log('⚠️ Brands section not found, cannot inject slider');
			return;
		}

		console.log('🎯 Found brands section, injecting slider...');

		// Create slider section
		const sliderSection = document.createElement('section');
		sliderSection.className = 'jsx-c7c892e1b4771724 py-8 relative';
		sliderSection.setAttribute('data-persistent-slider', 'true');
		
		sliderSection.innerHTML = `
		<div class="jsx-c7c892e1b4771724 w-[95%] md:w-[90%] xl:w-[95%] 2xl:w-[75%] mx-auto px-4">
			<div class="text-center mb-8">
				<div style="background:rgba(255, 255, 255, 0.05);border:1px solid rgba(255, 255, 255, 0.1);box-shadow:0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1);backdrop-filter:blur(12px)" class="jsx-c7c892e1b4771724 px-4 py-1.5 rounded-full text-center text-sm text-gray-300 inline-block mb-4">
					Our Work in Action
				</div>
				<h2 class="text-2xl md:text-3xl font-bold text-white mb-2">Stickers That Make an Impact</h2>
				<p class="text-gray-300 text-base">See how our premium stickers transform brands and spaces worldwide</p>
			</div>

			<div class="stickerverse-slider">
				<button class="stickerverse-slider--btn stickerverse-slider--btn__prev">
					<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<path d="m15 18-6-6 6-6" />
					</svg>
				</button>

				<div class="stickerverse-slides__wrapper">
					<div class="stickerverse-slides">
						<div class="stickerverse-slide" data-current>
							<div class="stickerverse-slide__inner">
								<div class="stickerverse-slide--image__wrapper">
									<img class="stickerverse-slide--image" src="https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628948/stickerverseHelmet_atrvi7.webp" alt="Premium Vinyl Stickers on Helmet" />
								</div>
							</div>
						</div>
						<div class="stickerverse-slide__bg" style="--bg: url(https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628948/stickerverseHelmet_atrvi7.webp); --dir: 0" data-current></div>

						<div class="stickerverse-slide" data-next>
							<div class="stickerverse-slide__inner">
								<div class="stickerverse-slide--image__wrapper">
									<img class="stickerverse-slide--image" src="https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628951/stickerverseBottle_m6rxb5.webp" alt="Waterproof Stickers on Water Bottle" />
								</div>
							</div>
						</div>
						<div class="stickerverse-slide__bg" style="--bg: url(https://res.cloudinary.com/dxcnvqk6b/image/upload/v1750628951/stickerverseBottle_m6rxb5.webp); --dir: 1" data-next></div>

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
		console.log('✅ Slider HTML injected successfully!');
		
		this.isInjected = true;
		this.setupSliderFunctionality();
	}

	setupSliderFunctionality() {
		const slides = [...document.querySelectorAll(".stickerverse-slide")];
		const slidesInfo = [...document.querySelectorAll(".stickerverse-slide-info")];
		const buttons = {
			prev: document.querySelector(".stickerverse-slider--btn__prev"),
			next: document.querySelector(".stickerverse-slider--btn__next")
		};

		// Clean up existing instances
		this.sliderInstances.forEach(instance => instance.destroy && instance.destroy());
		this.sliderInstances = [];

		// Setup tilt effects
		slides.forEach((slide, i) => {
			const slideInner = slide.querySelector(".stickerverse-slide__inner");
			const slideInfoInner = slidesInfo[i]?.querySelector(".stickerverse-slide-info__inner");

			if (slideInner && slideInfoInner) {
				const tiltInstance = tilt(slide, { target: [slideInner, slideInfoInner] });
				this.sliderInstances.push(tiltInstance);
			}
		});

		// Setup navigation
		if (buttons.prev && buttons.next) {
			buttons.prev.addEventListener("click", this.change(-1));
			buttons.next.addEventListener("click", this.change(1));
		}

		// Hide loader
		const loader = document.querySelector(".stickerverse-slider-loader");
		if (loader) {
			loader.style.opacity = 0;
			loader.style.pointerEvents = "none";
		}

		console.log('🎮 Slider functionality initialized');
	}

	change(direction) {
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

	destroy() {
		if (this.observer) {
			this.observer.disconnect();
			this.observer = null;
		}
		
		this.sliderInstances.forEach(instance => instance.destroy && instance.destroy());
		this.sliderInstances = [];
		
		const slider = document.querySelector('[data-persistent-slider]');
		if (slider) {
			slider.remove();
		}
		
		console.log('🗑️ Persistent slider destroyed');
	}
}

// Initialize when ready
if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', () => {
		window.persistentSlider = new PersistentSlider();
	});
} else {
	window.persistentSlider = new PersistentSlider();
}

// Global reference for debugging
window.PersistentSlider = PersistentSlider;

console.log('💪 Bulletproof slider loaded - Next.js can\'t stop us now!'); 