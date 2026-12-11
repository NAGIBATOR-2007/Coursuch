const themeBtn = document.getElementById('themeToggle');

if (localStorage.getItem('backroomsTheme') === 'dark') {
    document.body.classList.add('dark-theme');
    if (themeBtn) themeBtn.textContent = '☀️ Переключить тему';
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');

        if (document.body.classList.contains('dark-theme')) {
            themeBtn.textContent = '☀️ Переключить тему';
            localStorage.setItem('backroomsTheme', 'dark');
        } else {
            themeBtn.textContent = '🌚 Переключить тему';
            localStorage.setItem('backroomsTheme', 'light');
        }
    });
}

const searchInput = document.getElementById('levelSearch');
const filterBtns = document.querySelectorAll('.filter-btn');
const levelCards = document.querySelectorAll('.level-card');
const noResultsMsg = document.getElementById('noResultsMessage');

if (searchInput && filterBtns.length > 0) {
    let currentCategory = 'all';

    function filterLevels() {
        const searchText = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;

        const oldPositions = new Map();
        levelCards.forEach(card => {
            if (card.style.display !== 'none') {
                oldPositions.set(card, card.getBoundingClientRect());
            }
        });

        levelCards.forEach(card => {
            const cardCategory = card.getAttribute('data-class');
            const cardText = card.textContent.toLowerCase();

            const matchesCategory = (currentCategory === 'all') || (cardCategory === currentCategory);
            const matchesSearch = cardText.includes(searchText);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        levelCards.forEach(card => {
            if (card.style.display !== 'none') {
                const oldPos = oldPositions.get(card);
                const newPos = card.getBoundingClientRect();

                if (oldPos) {
                    const deltaX = oldPos.left - newPos.left;
                    const deltaY = oldPos.top - newPos.top;

                    card.style.transition = 'none';
                    card.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
                } else {
                    card.style.transition = 'none';
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                }
            }
        });

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                levelCards.forEach(card => {
                    if (card.style.display !== 'none') {
                        card.style.transition = 'transform 0.35s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease';
                        card.style.transform = '';
                        card.style.opacity = '1';
                    }
                });
            });
        });

        if (noResultsMsg) {
            noResultsMsg.style.display = (visibleCount === 0) ? 'block' : 'none';
        }
    }

    searchInput.addEventListener('input', filterLevels);

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentCategory = btn.getAttribute('data-filter');
            filterLevels();
        });
    });
}

const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            btn.classList.add('active');

            const targetId = btn.getAttribute('data-tab');
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

const protocolModal = document.getElementById('protocolModal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalOpenBtns = document.querySelectorAll('.modal-open-btn');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalOkBtn = document.getElementById('modalOkBtn');

if (protocolModal && modalOpenBtns.length > 0) {
    
    function closeProtocolModal() {
        protocolModal.style.display = 'none';
    }

    modalOpenBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title');
            const protocol = btn.getAttribute('data-protocol');
            modalTitle.textContent = title;
            modalText.textContent = protocol;
            protocolModal.style.display = 'flex';
        });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProtocolModal);
    if (modalOkBtn) modalOkBtn.addEventListener('click', closeProtocolModal);
    protocolModal.addEventListener('click', (event) => {
        if (event.target === protocolModal) {
            closeProtocolModal();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && protocolModal.style.display === 'flex') {
            closeProtocolModal();
        }
    });
}

const reportForm = document.getElementById('reportForm');

if (reportForm) {
    const agentInput = document.getElementById('agentName');
    const titleInput = document.getElementById('levelTitle');
    const classSelect = document.getElementById('dangerClass');
    const descInput = document.getElementById('levelDesc');
    const previewBadge = document.getElementById('previewBadge');
    const previewTitle = document.getElementById('previewTitle');
    const previewDesc = document.getElementById('previewDesc');
    const previewAuthor = document.getElementById('previewAuthor');
    const savedGrid = document.getElementById('savedReportsGrid');
    const emptyText = document.getElementById('emptyArchiveText');
    const successMsg = document.getElementById('formSuccessMsg');
    const clearReportsBtn = document.getElementById('clearReportsBtn');

    const classMap = {
        safe: { text: 'Класс 1 • Безопасно', css: 'badge badge-safe' },
        warning: { text: 'Класс 3 • Нестабильно', css: 'badge badge-warning' },
        danger: { text: 'Класс 5 • Смертельно опасно', css: 'badge badge-danger' }
    };

    function updatePreview() {
        const selected = classMap[classSelect.value];
        previewBadge.textContent = selected.text;
        previewBadge.className = selected.css;

        previewTitle.textContent = titleInput.value.trim() || 'Уровень ??? — «Без названия»';
        previewDesc.textContent = descInput.value.trim() || 'Здесь появится ваше описание уровня по мере заполнения формы слева...';
        previewAuthor.textContent = 'Автор: ' + (agentInput.value.trim() || 'Неизвестный странник');
    }

    agentInput.addEventListener('input', updatePreview);
    titleInput.addEventListener('input', updatePreview);
    classSelect.addEventListener('change', updatePreview);
    descInput.addEventListener('input', updatePreview);
    function renderSavedReports() {
        const reports = JSON.parse(localStorage.getItem('backroomsReports')) || [];
        savedGrid.innerHTML = '';

        if (reports.length === 0) {
            emptyText.style.display = 'block';
            return;
        }

        emptyText.style.display = 'none';
        reports.forEach(rep => {
            const badgeInfo = classMap[rep.danger] || classMap.safe;
            const card = document.createElement('article');
            card.className = 'info-card';
            card.innerHTML = `
                <div>
                    <span class="${badgeInfo.css}">${badgeInfo.text}</span>
                    <h3>${rep.title}</h3>
                    <p>${rep.desc}</p>
                </div>
                <span class="preview-author">Автор: ${rep.author} • ${rep.date}</span>
            `;
            savedGrid.appendChild(card);
        });
    }

    reportForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newReport = {
            author: agentInput.value.trim(),
            title: titleInput.value.trim(),
            danger: classSelect.value,
            desc: descInput.value.trim(),
            date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        const reports = JSON.parse(localStorage.getItem('backroomsReports')) || [];
        reports.unshift(newReport);
        localStorage.setItem('backroomsReports', JSON.stringify(reports));

        successMsg.style.display = 'block';
        reportForm.reset();
        updatePreview();
        renderSavedReports();

        setTimeout(() => { successMsg.style.display = 'none'; }, 4000);
    });

    if (clearReportsBtn) {
        clearReportsBtn.addEventListener('click', () => {
            localStorage.removeItem('backroomsReports');
            renderSavedReports();
        });
    }

    renderSavedReports();
}

const openDrawerBtn = document.getElementById('openDrawerBtn');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');
const sideDrawer = document.getElementById('sideDrawer');
const drawerOverlay = document.getElementById('drawerOverlay');

if (openDrawerBtn && sideDrawer && drawerOverlay) {
    function openDrawer() {
        sideDrawer.classList.add('open');
        drawerOverlay.classList.add('active');
    }

    function closeDrawer() {
        sideDrawer.classList.remove('open');
        drawerOverlay.classList.remove('active');
    }

    openDrawerBtn.addEventListener('click', openDrawer);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    drawerOverlay.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sideDrawer.classList.contains('open')) {
            closeDrawer();
        }
    });
}

const rightEdgeZone = document.getElementById('rightEdgeZone');
const memeDrawer = document.getElementById('memeDrawer');

if (rightEdgeZone && memeDrawer) {
    let noclipCooldown = false;

    function openMemeDrawer() {
        if (!noclipCooldown && !memeDrawer.classList.contains('open')) {
            memeDrawer.classList.add('open');
        }
    }

    function closeMemeDrawer() {
        memeDrawer.classList.remove('open');
        noclipCooldown = true;
        setTimeout(() => { noclipCooldown = false; }, 3000);
    }

    rightEdgeZone.addEventListener('mouseenter', openMemeDrawer);
    memeDrawer.addEventListener('click', closeMemeDrawer);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && memeDrawer.classList.contains('open')) {
            closeMemeDrawer();
        }
    });
}

const openVideoBtn = document.getElementById('openVideoBtn');
const videoModal = document.getElementById('videoModal');
const closeVideoBtn = document.getElementById('closeVideoBtn');
const videoPlayer = document.getElementById('backroomsVideoPlayer');

if (openVideoBtn && videoModal && videoPlayer) {
    openVideoBtn.addEventListener('click', () => {
        videoModal.classList.add('active');
        videoPlayer.currentTime = 0;
        videoPlayer.play();
    });
    function closeFullscreenVideo() {
        videoModal.classList.remove('active');
        videoPlayer.pause();
    }

    if (closeVideoBtn) {
        closeVideoBtn.addEventListener('click', closeFullscreenVideo);
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoModal.classList.contains('active')) {
            closeFullscreenVideo();
        }
    });
}

const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');
if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', () => navMenu.classList.toggle('open'));
}