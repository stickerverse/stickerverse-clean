// Simplified Stickerverse Slider - For HTTrack site with disabled Next.js
console.log('🚀 Simple Stickerverse slider loading...');

// Basic slider functionality
const lerp = (a, b, t) => a + (b - a) * t;

class Vec2 {
    constructor(x = 0, y = 0) { this.x = x; this.y = y; }
    set(x, y) { this.x = x; this.y = y; }
    lerp(v, t) { this.x = lerp(this.x, v.x, t); this.y = lerp(this.y, v.y, t); }
}

const vec2 = (x = 0, y = 0) => new Vec2(x, y);

let rafId;
function startAnimation(callback) {
    const animate = () => {
        callback();
        rafId = requestAnimationFrame(animate);
    };
    animate();
}

function tilt(slide) {
    const slideInner = slide.querySelector(".stickerverse-slide__inner");
    if (!slideInner) return;

    let lerpAmount = 0.06;
    const rotDeg = { current: vec2(), target: vec2() };
    const bgPos = { current: vec2(), target: vec2() };

    const ticker = () => {
        rotDeg.current.lerp(rotDeg.target, lerpAmount);
        bgPos.current.lerp(bgPos.target, lerpAmount);

        slideInner.style.setProperty("--rotX", rotDeg.current.y.toFixed(2) + "deg");
        slideInner.style.setProperty("--rotY", rotDeg.current.x.toFixed(2) + "deg");
        slideInner.style.setProperty("--bgPosX", bgPos.current.x.toFixed(2) + "%");
        slideInner.style.setProperty("--bgPosY", bgPos.current.y.toFixed(2) + "%");
    };

    const onMouseMove = (e) => {
        lerpAmount = 0.1;
        const rect = slide.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const offsetY = e.clientY - rect.top;
        
        const ox = (offsetX - slide.clientWidth * 0.5) / (Math.PI * 3);
        const oy = -(offsetY - slide.clientHeight * 0.5) / (Math.PI * 4);
        
        rotDeg.target.set(ox, oy);
        bgPos.target.set(-ox * 0.3, oy * 0.3);
    };

    const onMouseLeave = () => {
        lerpAmount = 0.06;
        rotDeg.target.set(0, 0);
        bgPos.target.set(0, 0);
    };

    slide.addEventListener("mousemove", onMouseMove);
    slide.addEventListener("mouseleave", onMouseLeave);

    startAnimation(ticker);
}

function setupSlider() {
    console.log('🔄 Setting up simplified slider...');

    // Hide loader immediately
    const loader = document.querySelector(".stickerverse-slider-loader");
    if (loader) {
        loader.style.opacity = 0;
        loader.style.pointerEvents = "none";
        console.log('✅ Loader hidden');
    }

    // Setup slides
    const slides = document.querySelectorAll(".stickerverse-slide");
    console.log(`🎯 Found ${slides.length} slides`);

    slides.forEach((slide, i) => {
        tilt(slide);
    });

    // Setup navigation
    const prevBtn = document.querySelector(".stickerverse-slider--btn__prev");
    const nextBtn = document.querySelector(".stickerverse-slider--btn__next");

    if (prevBtn && nextBtn) {
        console.log('🎮 Setting up navigation buttons');

        prevBtn.addEventListener("click", () => changeSlide(-1));
        nextBtn.addEventListener("click", () => changeSlide(1));
    }

    console.log('✅ Simplified slider setup complete!');
}

function changeSlide(direction) {
    console.log(`🔄 Changing slide direction: ${direction}`);

    const current = {
        slide: document.querySelector(".stickerverse-slide[data-current]"),
        slideInfo: document.querySelector(".stickerverse-slide-info[data-current]"),
        slideBg: document.querySelector(".stickerverse-slide__bg[data-current]")
    };
    const previous = {
        slide: document.querySelector(".stickerverse-slide[data-previous]"),
        slideInfo: document.querySelector(".stickerverse-slide-info[data-previous]"),
        slideBg: document.querySelector(".stickerverse-slide__bg[data-previous]")
    };
    const next = {
        slide: document.querySelector(".stickerverse-slide[data-next]"),
        slideInfo: document.querySelector(".stickerverse-slide-info[data-next]"),
        slideBg: document.querySelector(".stickerverse-slide__bg[data-next]")
    };

    // Remove current attributes
    Object.values(current).forEach((el) => el && el.removeAttribute("data-current"));
    Object.values(previous).forEach((el) => el && el.removeAttribute("data-previous"));
    Object.values(next).forEach((el) => el && el.removeAttribute("data-next"));

    // Shift slides
    if (direction === 1) {
        let temp = current;
        current = next;
        next = previous;
        previous = temp;
    } else if (direction === -1) {
        let temp = current;
        current = previous;
        previous = next;
        next = temp;
    }

    // Set z-index
    if (current.slide) current.slide.style.zIndex = "20";
    if (previous.slide) previous.slide.style.zIndex = direction === 1 ? "30" : "10";
    if (next.slide) next.slide.style.zIndex = direction === 1 ? "10" : "30";

    // Set new attributes
    Object.values(current).forEach((el) => el && el.setAttribute("data-current", ""));
    Object.values(previous).forEach((el) => el && el.setAttribute("data-previous", ""));
    Object.values(next).forEach((el) => el && el.setAttribute("data-next", ""));

    console.log('✅ Slide change complete');
}

function injectSlider() {
    console.log('🎯 Looking for injection point...');

    // Look for brands section - multiple approaches
    let brandsSection = null;
    
    // Try different ways to find the brands section
    const brandImages = document.querySelectorAll('img[alt*="Amazon"], img[alt*="Nike"], img[class*="brand-float"]');
    if (brandImages.length > 0) {
        brandsSection = brandImages[0].closest('section');
        console.log('✅ Found brands section via brand images');
    }
    
    if (!brandsSection) {
        // Fallback: look for text content
        const sections = document.querySelectorAll('section');
        for (const section of sections) {
            if (section.textContent.includes('Brands we print for') || 
                section.textContent.includes('Amazon') || 
                section.querySelector('.brand-float-1')) {
                brandsSection = section;
                console.log('✅ Found brands section via text content');
                break;
            }
        }
    }

    if (!brandsSection) {
        console.error('❌ Could not find brands section');
        return;
    }

    // Create slider HTML
    const sliderSection = document.createElement('section');
    sliderSection.className = 'jsx-c7c892e1b4771724 py-8 relative';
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
    console.log('✅ Slider HTML injected!');

    // Setup functionality
    setTimeout(() => {
        setupSlider();
    }, 100);
}

// Initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectSlider);
} else {
    injectSlider();
}

console.log('💪 Simple slider loaded!'); 