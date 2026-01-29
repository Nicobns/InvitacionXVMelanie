window.addEventListener('load', () => {
    const container = document.querySelector('.invitation-container');
    container.style.opacity = '0';
    let opacity = 0;
    const fadeIn = setInterval(() => {
        if (opacity >= 1) clearInterval(fadeIn);
        opacity += 0.05;
        container.style.opacity = opacity;
    }, 80);

    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseover', () => {
            btn.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
        });
        btn.addEventListener('mouseout', () => {
            btn.style.boxShadow = 'none';
        });
    });
});