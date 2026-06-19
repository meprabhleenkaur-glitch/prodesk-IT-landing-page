// Dark Theme Class State Manager
const themeBtn = document.getElementById('theme-toggle');
const rootBody = document.body;

themeBtn.addEventListener('click', () => {
    rootBody.classList.toggle('dark-theme');
    
    // Smoothly update the button label based on the active layout theme
    if (rootBody.classList.contains('dark-theme')) {
        themeBtn.textContent = '☀️ Light Mode';
    } else {
        themeBtn.textContent = '🌙 Dark Mode';
    }
});

// Responsive Mobile Hamburger Open/Close Drawer Toggle
const burgerBtn = document.getElementById('menu-burger');
const navDrawer = document.getElementById('primary-navigation');

burgerBtn.addEventListener('click', () => {
    // Check if the menu is currently expanded by reading the aria attribute string
    const isOpen = burgerBtn.getAttribute('aria-expanded') === 'true';
    
    if (!isOpen) {    
        burgerBtn.setAttribute('aria-expanded', 'true');
        navDrawer.setAttribute('data-visible', '');
    } else {
        burgerBtn.setAttribute('aria-expanded', 'false');
        navDrawer.removeAttribute('data-visible');
    }
});

// 3. Layout Security Window Watcher
// Auto-clears absolute mobile menu contexts if user manually drags or rotates screen above desktop breakpoint widths
window.addEventListener('resize', () => {
    if (window.innerWidth > 832) {
        burgerBtn.setAttribute('aria-expanded', 'false');
        navDrawer.removeAttribute('data-visible');
    }
});
