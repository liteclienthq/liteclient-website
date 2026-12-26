// Theme toggle (works on home + all comparison pages)
document.addEventListener('DOMContentLoaded', () => {
    const toggles = document.querySelectorAll('[data-theme-toggle]');
    toggles.forEach((btn) => {
        btn.addEventListener('click', () => {
            const root = document.documentElement;
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            root.style.colorScheme = next;
            try {
                localStorage.setItem('theme', next);
            } catch {
                // Ignore storage restrictions
            }
        });
    });

    // Keep version & stats badges synced with the latest published Open VSX release
    const versionBadge = document.getElementById('latest-version-badge');
    const statsBadge = document.getElementById('live-stats-badge');
    if (versionBadge || statsBadge) {
        fetch('https://open-vsx.org/api/liteclienthq/liteclient')
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (!data) return;
                if (versionBadge && typeof data.version === 'string' && /^\d+\.\d+\.\d+/.test(data.version)) {
                    versionBadge.textContent = `v${data.version} ↗`;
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
