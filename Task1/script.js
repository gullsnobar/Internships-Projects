 const toggleBtn = document.getElementById('toggleBtn');
 const sidebar = document.getElementById('sidebar');
 const overlay = document.getElementById('overlay');
 let isOpen = false;

 function toggleSidebar() {
     isOpen = !isOpen;

     if (isOpen) {
         sidebar.classList.add('active');
         overlay.classList.add('active');
         toggleBtn.classList.add('active');
         document.body.style.overflow = 'hidden';
     } else {
         sidebar.classList.remove('active');
         overlay.classList.remove('active');
         toggleBtn.classList.remove('active');
         document.body.style.overflow = 'auto';
     }
 }

 // Toggle button click
 toggleBtn.addEventListener('click', toggleSidebar);

 // Overlay click to close
 overlay.addEventListener('click', toggleSidebar);

 // Close sidebar on escape key
 document.addEventListener('keydown', (e) => {
     if (e.key === 'Escape' && isOpen) {
         toggleSidebar();
     }
 });

 // Handle window resize
 window.addEventListener('resize', () => {
     if (window.innerWidth > 768 && isOpen) {
         // Keep sidebar behavior consistent on resize
     }
 });

 // Smooth scroll for nav links (demo)
 document.querySelectorAll('.nav-link').forEach(link => {
     link.addEventListener('click', (e) => {
         e.preventDefault();

         // Add active state animation
         link.style.transform = 'translateX(12px) scale(0.98)';
         setTimeout(() => {
             link.style.transform = 'translateX(8px)';
         }, 150);

         // Close sidebar on mobile after click
         if (window.innerWidth <= 768) {
             setTimeout(() => {
                 toggleSidebar();
             }, 300);
         }
     });
 });

 // Add ripple effect to toggle button
 toggleBtn.addEventListener('click', function(e) {
     const ripple = document.createElement('div');
     const rect = this.getBoundingClientRect();
     const size = Math.max(rect.width, rect.height);
     const x = e.clientX - rect.left - size / 2;
     const y = e.clientY - rect.top - size / 2;

     ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;

     this.appendChild(ripple);

     setTimeout(() => {
         ripple.remove();
     }, 600);
 });

 // Add CSS for ripple animation
 const style = document.createElement('style');
 style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
            .toggle-btn {
                position: relative;
                overflow: hidden;
            }
        `;
 document.head.appendChild(style);