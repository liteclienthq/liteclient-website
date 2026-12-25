const themeControllers = document.querySelectorAll('.theme-controller');

// Restore checkbox state after page loads
document.addEventListener('DOMContentLoaded', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    themeControllers.forEach((controller) => {
        controller.checked = currentTheme === 'dark';
    });
});

// Listen for checkbox changes and update theme
themeControllers.forEach((controller) => {
    controller.addEventListener('change', () => {
        const newTheme = controller.checked ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);

        // Force Tailwind to reprocess styles
        document.documentElement.style.colorScheme = newTheme;

        themeControllers.forEach((toggle) => {
            toggle.checked = newTheme === 'dark';
        });

        localStorage.setItem('theme', newTheme);
    });
});

// Prevent zoom on input focus on mobile
if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
    const meta = document.querySelector('meta[name="viewport"]');
    if (meta) {
        meta.setAttribute('content', meta.getAttribute('content') + ', user-scalable=yes');
    }
}

// Add touch-friendly features
document.addEventListener('DOMContentLoaded', () => {
    // Prevent default touch behavior for smooth scrolling
    if ('ontouchstart' in window) {
        document.documentElement.style.touchAction = 'manipulation';
    }

    // Keep version & stats badges synced with the latest published Open VSX release
    const versionBadge = document.getElementById('latest-version-badge');
    const statsBadge = document.getElementById('live-stats-badge');
    if (versionBadge || statsBadge) {
        fetch('https://open-vsx.org/api/liteclienthq/liteclient')
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (!data) return;
                if (versionBadge && typeof data.version === 'string' && /^\d+\.\d+\.\d+/.test(data.version)) {
                    versionBadge.textContent = `Now shipping v${data.version} ↗`;
                }
                if (statsBadge && typeof data.downloadCount === 'number') {
                    const count = data.downloadCount >= 1000
                        ? `${Math.floor(data.downloadCount / 1000)}K+`
                        : `${data.downloadCount}`;
                    const rating = typeof data.averageRating === 'number'
                        ? ` · ${data.averageRating.toFixed(1)}★`
                        : '';
                    statsBadge.textContent = `${count} Open VSX downloads${rating}`;
                }
            })
            .catch(() => {
                // Keep static fallback text if the registry is unreachable
            });
    }
});
