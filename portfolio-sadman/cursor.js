// script.js - ফিউচারিস্টিক হলোগ্রাফিক কার্সর (মোবাইল সাপোর্ট সহ)
document.addEventListener('DOMContentLoaded', function() {
    // এলিমেন্ট সংগ্রহ
    const cursorDot = document.querySelector('.cursor-dot');
    const ring1 = document.querySelector('.holo-ring-1');
    const ring2 = document.querySelector('.holo-ring-2');
    const ring3 = document.querySelector('.holo-ring-3');
    const scanLine = document.querySelector('.holo-scan-line');
    
    // এলিমেন্ট না পাইলে বন্ধ করুন
    if (!cursorDot || !ring1) {
        console.log('কার্সর এলিমেন্ট পাওয়া যায়নি');
        return;
    }
    
    // মোবাইল চেক করুন
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    
    // মোবাইলে হলে স্পিড কমিয়ে দিন
    const speedFactor = isMobile ? 0.3 : 1;
    
    // ফিউচারিস্টিক গ্রিড যোগ করুন (যদি না থাকে)
    if (!document.querySelector('.futuristic-grid')) {
        const grid = document.createElement('div');
        grid.className = 'futuristic-grid';
        document.body.appendChild(grid);
    }
    
    // মাউস পজিশন ট্র্যাকিং
    let mouseX = 0, mouseY = 0;
    
    // প্রতিটি এলিমেন্টের জন্য আলাদা পজিশন
    let ring1X = 0, ring1Y = 0;
    let ring2X = 0, ring2Y = 0;
    let ring3X = 0, ring3Y = 0;
    let scanX = 0, scanY = 0;
    
    // স্পিড কন্ট্রোল (ভিন্ন ভিন্ন গতি)
    const speed = {
        ring1: 0.25 * speedFactor,
        ring2: 0.18 * speedFactor,
        ring3: 0.12 * speedFactor,
        scan: 0.22 * speedFactor
    };
    
    // মাউস মুভ ইভেন্ট
    window.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // কোর সরাসরি মাউসের সাথে
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
        
        // মোবাইলে না হলে ইফেক্ট তৈরি করুন
        if (!isMobile) {
            // ডিজিটাল ডট তৈরি (মাঝে মাঝে)
            if (Math.random() > 0.94) {
                createDigitalDot(mouseX, mouseY);
            }
            
            // গ্লিচ পার্টিকেল তৈরি (কম বেশি)
            if (Math.random() > 0.97) {
                createGlitchParticle(mouseX, mouseY);
            }
        }
    });
    
    // মোবাইলে টাচ ইভেন্ট সাপোর্ট
    if (isMobile) {
        window.addEventListener('touchmove', function(e) {
            e.preventDefault();
            const touch = e.touches[0];
            mouseX = touch.clientX;
            mouseY = touch.clientY;
            
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });
        
        window.addEventListener('touchstart', function(e) {
            const touch = e.touches[0];
            mouseX = touch.clientX;
            mouseY = touch.clientY;
            
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });
    }
    
    // অ্যানিমেশন ফাংশন
    function animate() {
        // রিং ১ (মাঝারি গতি)
        ring1X += (mouseX - ring1X) * speed.ring1;
        ring1Y += (mouseY - ring1Y) * speed.ring1;
        ring1.style.left = ring1X + 'px';
        ring1.style.top = ring1Y + 'px';
        
        // রিং ২ (ধীর গতি)
        ring2X += (mouseX - ring2X) * speed.ring2;
        ring2Y += (mouseY - ring2Y) * speed.ring2;
        ring2.style.left = ring2X + 'px';
        ring2.style.top = ring2Y + 'px';
        
        // রিং ৩ (সবচেয়ে ধীর)
        ring3X += (mouseX - ring3X) * speed.ring3;
        ring3Y += (mouseY - ring3Y) * speed.ring3;
        ring3.style.left = ring3X + 'px';
        ring3.style.top = ring3Y + 'px';
        
        // স্ক্যান লাইন (মাঝারি-দ্রুত)
        scanX += (mouseX - scanX) * speed.scan;
        scanY += (mouseY - scanY) * speed.scan;
        scanLine.style.left = scanX + 'px';
        scanLine.style.top = scanY + 'px';
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // ডিজিটাল ডট তৈরি ফাংশন
    function createDigitalDot(x, y) {
        const dot = document.createElement('div');
        dot.className = 'digital-dot';
        dot.style.left = x + 'px';
        dot.style.top = y + 'px';
        
        // র্যান্ডম অফসেট
        const offsetX = (Math.random() - 0.5) * 30;
        const offsetY = (Math.random() - 0.5) * 30;
        dot.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        
        document.body.appendChild(dot);
        
        // ১ সেকেন্ড পর রিমুভ
        setTimeout(() => {
            if (dot.parentNode) dot.remove();
        }, 1000);
    }
    
    // গ্লিচ পার্টিকেল তৈরি ফাংশন
    function createGlitchParticle(x, y) {
        const glitch = document.createElement('div');
        glitch.className = 'glitch-particle';
        glitch.style.left = x + 'px';
        glitch.style.top = y + 'px';
        
        // র্যান্ডম স্কেল
        const scale = 0.5 + Math.random() * 1.5;
        glitch.style.transform = `scale(${scale})`;
        
        document.body.appendChild(glitch);
        
        // ৮০০ms পর রিমুভ
        setTimeout(() => {
            if (glitch.parentNode) glitch.remove();
        }, 800);
    }
    
    // হোভার ইফেক্ট (মোবাইলে না)
    if (!isMobile) {
        const hoverElements = document.querySelectorAll('a, button, .btn, .project-card, .btn-github');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                // দ্রুত অ্যানিমেশন
                ring1.style.animationDuration = '1.5s';
                ring2.style.animationDuration = '1.2s';
                ring3.style.animationDuration = '1s';
                scanLine.style.animationDuration = '1.5s';
                
                // স্কেল বাড়ান
                ring1.style.transform = 'translate(-50%, -50%) scale(1.3)';
                ring2.style.transform = 'translate(-50%, -50%) scale(1.2)';
                ring3.style.transform = 'translate(-50%, -50%) scale(1.1)';
                
                // উজ্জ্বলতা বাড়ান
                ring1.style.opacity = '1';
                ring2.style.opacity = '1';
                ring3.style.opacity = '1';
                scanLine.style.opacity = '0.9';
            });
            
            el.addEventListener('mouseleave', () => {
                // স্বাভাবিক অ্যানিমেশন
                ring1.style.animationDuration = '4s';
                ring2.style.animationDuration = '3s';
                ring3.style.animationDuration = '2s';
                scanLine.style.animationDuration = '3s';
                
                // স্বাভাবিক স্কেল
                ring1.style.transform = 'translate(-50%, -50%) scale(1)';
                ring2.style.transform = 'translate(-50%, -50%) scale(1)';
                ring3.style.transform = 'translate(-50%, -50%) scale(1)';
                
                // স্বাভাবিক অপাসিটি
                ring1.style.opacity = '0.8';
                ring2.style.opacity = '0.8';
                ring3.style.opacity = '0.8';
                scanLine.style.opacity = '0.6';
            });
        });
    }
    
    // মাউস লিভ করলে (পৃষ্ঠা থেকে বের হলে)
    document.addEventListener('mouseleave', () => {
        cursorDot.style.opacity = '0';
        ring1.style.opacity = '0';
        ring2.style.opacity = '0';
        ring3.style.opacity = '0';
        scanLine.style.opacity = '0';
    });
    
    // মাউস এন্টার করলে (পৃষ্ঠায় ফিরলে)
    document.addEventListener('mouseenter', () => {
        cursorDot.style.opacity = '1';
        ring1.style.opacity = '0.8';
        ring2.style.opacity = '0.8';
        ring3.style.opacity = '0.8';
        scanLine.style.opacity = '0.6';
    });
    
    console.log('ফিউচারিস্টিক কার্সর চালু হয়েছে (মোবাইল: ' + (isMobile ? 'হ্যাঁ' : 'না') + ')');

});

