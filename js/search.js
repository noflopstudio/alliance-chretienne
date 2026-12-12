let allProfiles = [];
let currentUser = null;
let isProfileAdvancing = false;
let currentPresenceFilter = 'offline';


const presenceFilterStyle = document.createElement('style');
presenceFilterStyle.textContent = `
.profile-presence-toolbar {
    display: none;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    width: min(100%, 430px);
    margin: 12px auto 16px;
    padding: 10px 13px;
    border: 1px solid rgba(190, 25, 75, .13);
    border-radius: 14px;
    background: #fff;
    box-shadow: 0 5px 18px rgba(35, 20, 35, .06);
}
.profile-presence-toolbar.active { display: flex; }
.profile-presence-toolbar-label {
    color: #5b3450;
    font-size: 13px;
    font-weight: 700;
}
.profile-presence-toolbar button {
    flex: 1;
    border: 0;
    border-radius: 20px;
    padding: 11px 14px;
    color: #fff;
    font-size: 13px;
    font-weight: 800;
    cursor: pointer;
}
.profile-presence-toolbar .presence-filter-offline {
    background: #D93045;
}
.profile-presence-toolbar .presence-filter-online {
    background: #168447;
}
.profile-stack .profile-presence-badge {
    position: absolute;
    top: 16px;
    right: 16px;
    z-index: 5;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    border: 1px solid rgba(255,255,255,.65);
    border-radius: 30px;
    padding: 9px 13px;
    color: #fff;
    font-size: 12px;
    font-weight: 800;
    cursor: pointer;
    box-shadow: 0 3px 14px rgba(0,0,0,.20);
    backdrop-filter: blur(8px);
}
.profile-stack .profile-presence-badge.online {
    background: rgba(20, 130, 70, .92);
}
.profile-stack .profile-presence-badge.offline {
    background: rgba(217, 48, 69, .94);
}
.profile-presence-badge-dot {
    width: 8px;
    height: 8px;
    flex: 0 0 8px;
    border-radius: 50%;
    background: #fff;
}
.profile-stack .profile-card-country {
    flex-wrap: wrap;
}
.profile-card-meta-separator {
    opacity: .8;
}
.profile-card-gender {
    color: rgba(255,255,255,.96);
    font-size: 13px;
    font-weight: 700;
}
`;
document.head.appendChild(presenceFilterStyle);


const allianceProfileStackStyle = document.createElement('style');
allianceProfileStackStyle.textContent = `
/* ALLIANCE CHRETIENNE - ROSE ET BLEU MARINE */

.profile-grid.profile-stack {
    position: relative;
    display: block;
    width: min(100%, 430px);
    height: 565px;
    margin: 20px auto 55px;
    perspective: 1200px;
    isolation: isolate;
}

.profile-stack .profile-card {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    overflow: hidden;
    background: #fff;
    border: 1px solid rgba(255,255,255,.95);
    border-radius: 30px;
    box-shadow: 0 20px 55px rgba(190, 25, 75, .12),
                0 5px 18px rgba(35, 20, 35, .055);
    animation: none;
    transform-origin: 50% 90%;
    transition:
        transform 420ms cubic-bezier(.2,.75,.25,1),
        opacity 350ms ease,
        box-shadow 350ms ease;
    will-change: transform, opacity;
}

.profile-stack .profile-card-image {
    position: relative;
    flex: 1 1 auto;
    width: 100%;
    height: auto;
    min-height: 0;
    overflow: hidden;
    background: #fce7ef;
}

.profile-stack .profile-card-image img {
    display: block;
    width: 100%;
    height: 100% !important;
    object-fit: cover;
    object-position: center 35%;
    transition: transform 700ms ease;
}

.profile-stack .profile-card-photo-shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        to top,
        rgba(22, 8, 22, .76) 0%,
        rgba(22, 8, 22, .25) 25%,
        transparent 58%
    );
    pointer-events: none;
}

.profile-stack .profile-card-identity {
    position: absolute;
    left: 25px;
    right: 20px;
    bottom: 24px;
    z-index: 2;
    color: #fff;
}

.profile-stack .profile-card-name-line {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
}

.profile-stack .profile-card-title {
    color: #fff;
    font-size: 26px;
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -.5px;
    text-shadow: 0 2px 12px rgba(0,0,0,.2);
}

.profile-stack .profile-card-identity .online-status-dot {
    flex: 0 0 auto;
}

.profile-stack .profile-card-identity .facebook-verified-badge {
    width: 20px;
    height: 20px;
    filter: drop-shadow(0 2px 5px rgba(0,0,0,.2));
}

.profile-stack .profile-card-country {
    display: flex;
    align-items: center;
    gap: 7px;
    margin-top: 9px;
    color: rgba(255,255,255,.94);
    font-size: 14px;
    font-weight: 600;
}

.profile-stack .profile-card-actions {
    flex: 0 0 112px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 10px 12px;
    background: #fff;
}

.profile-stack .profile-card-actions button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 58px;
    height: 58px;
    padding: 0;
    border: 1px solid #f2e8ed;
    border-radius: 50%;
    background: #fff;
    color: #001E5B;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 7px 20px rgba(45, 20, 35, .075);
    transition: transform .22s ease, box-shadow .22s ease;
}

.profile-stack .profile-card-actions button:hover {
    transform: translateY(-4px) scale(1.06);
    box-shadow: 0 11px 25px rgba(190, 25, 75, .14);
}

.profile-stack .profile-card-actions .btn-like {
    width: 72px;
    height: 72px;
    border: none;
    background: #E9146C;
    color: #fff;
    font-size: 29px;
    box-shadow: 0 10px 26px rgba(233, 20, 108, .25);
}

.profile-stack .profile-card-actions .btn-like:hover {
    box-shadow: 0 14px 32px rgba(233, 20, 108, .32);
}

.profile-stack .profile-card-actions .btn-view {
    background: #F2F5FC;
    color: #001E5B;
    border: 1px solid #DCE5F5;
}

.profile-stack .profile-card-actions .btn-message {
    background: #FFFFFF;
    color: #001E5B;
    border: 1px solid #DCE5F5;
}

.profile-stack .profile-card-actions .btn-message:hover {
    background: #F2F5FC;
    color: #001E5B;
    box-shadow: 0 11px 25px rgba(0, 0, 0, .12);
}

.profile-stack .profile-card-actions button:disabled {
    opacity: .55;
    cursor: not-allowed;
}

.profile-stack .profile-card.is-stack-top {
    z-index: 3;
    opacity: 1;
    transform: translateY(0) scale(1);
    pointer-events: auto;
}

.profile-stack .profile-card.is-stack-next {
    z-index: 2;
    opacity: .82;
    transform: translateY(13px) scale(.955);
    pointer-events: none;
}

.profile-stack .profile-card.is-stack-third {
    z-index: 1;
    opacity: .48;
    transform: translateY(25px) scale(.91);
    pointer-events: none;
}

.profile-stack .profile-card.is-stack-hidden {
    opacity: 0;
    transform: translateY(35px) scale(.88);
    pointer-events: none;
}


/* Une seule carte visible : aucun bord des profils suivants */
.profile-stack .profile-card:not(.is-stack-top):not(.is-swiping-left):not(.is-swiping-right) {
    opacity: 0 !important;
    visibility: hidden !important;
    transform: translateY(0) scale(.94) !important;
    pointer-events: none !important;
}

/* Transition fluide de la carte suivante */
.profile-stack .profile-card.is-stack-top {
    visibility: visible !important;
    opacity: 1;
    transform: translateY(0) scale(1);
}

/* Glissement façon Tinder */
.profile-stack .profile-card.is-swiping-left {
    opacity: 0 !important;
    visibility: visible !important;
    transform: translate3d(-140%, 35px, 0) rotate(-20deg) !important;
    pointer-events: none !important;
    transition:
        transform 380ms cubic-bezier(.32,.02,.68,.35),
        opacity 300ms ease !important;
}

.profile-stack .profile-card.is-swiping-right {
    opacity: 0 !important;
    visibility: visible !important;
    transform: translate3d(140%, 35px, 0) rotate(20deg) !important;
    pointer-events: none !important;
    transition:
        transform 380ms cubic-bezier(.32,.02,.68,.35),
        opacity 300ms ease !important;
}

.profile-stack .profile-card.is-stack-top {
    opacity: 1;
    visibility: visible !important;
    transform: translateY(0) scale(1);
}

.profile-stack .profile-card.is-stack-top:hover {
    transform: translateY(-3px) scale(1);
}

.profile-stack .profile-card.is-swiping-left {
    opacity: 0;
    transform: translate(-125%, 25px) rotate(-16deg) !important;
    pointer-events: none;
}

.profile-stack .profile-card.is-swiping-right {
    opacity: 0;
    transform: translate(125%, 25px) rotate(16deg) !important;
    pointer-events: none;
}

@media (max-width: 600px) {
    .profile-grid.profile-stack {
        width: calc(100% - 16px);
        max-width: 390px;
        height: 535px;
        margin: 14px auto 45px;
    }

    .profile-stack .profile-card {
        border-radius: 26px;
    }

    .profile-stack .profile-card-actions {
        flex-basis: 105px;
        gap: 19px;
    }

    .profile-stack .profile-card-title {
        font-size: 24px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .profile-stack .profile-card {
        transition: opacity 180ms ease;
    }
}
`;
document.head.appendChild(allianceProfileStackStyle);



async function updateMyLastSeen() {

    if (!currentUser || !window.supabaseClient) return;

    const { error } = await window.supabaseClient
        .from('profiles')
        .update({
            last_seen: new Date().toISOString()
        })
        .eq('id', currentUser.id);

    if (error) {
        console.error('❌ Erreur mise à jour last_seen :', error);
    }
}

function isProfileOnline(profile) {

    if (!profile.last_seen) {
        return false;
    }

    const lastSeen = new Date(profile.last_seen).getTime();
    const now = Date.now();

    // 🟢 Moins de 2 minutes = en ligne
    return (now - lastSeen) < 2 * 60 * 1000;
}

function startPresence() {

    updateMyLastSeen();

    setInterval(() => {
        updateMyLastSeen();
    }, 30 * 1000);

    document.addEventListener('visibilitychange', () => {

        if (!document.hidden) {
            updateMyLastSeen();
        }

    });

    window.addEventListener('focus', () => {
        updateMyLastSeen();
    });
}

async function loadFloatingProfile() {

    const photoElement = document.getElementById('floatingProfilePhoto');
    const nameElement = document.getElementById('floatingProfileName');

    if (!photoElement || !nameElement || !currentUser) {
        console.warn('⚠️ Éléments profil flottant introuvables');
        return;
    }

    try {

        console.log('👤 Chargement du profil flottant...');
        console.log('🆔 Mon ID :', currentUser.id);

        const { data: photos, error: photosError } =
            await window.supabaseClient
                .from('profile_photos')
                .select('photo_url, is_primary, status, created_at')
                .eq('profile_id', currentUser.id)
                .eq('status', 'approved')
                .order('is_primary', {
                    ascending: false
                })
                .order('created_at', {
                    ascending: true
                });

        console.log('📸 PHOTOS TROUVÉES :', photos);

        if (photosError) {

            console.error(
                '❌ Erreur chargement photos flottantes :',
                photosError
            );

            return;
        }

        const primaryPhoto =
            photos.find(photo => photo.is_primary) ||
            photos[0];

        if (primaryPhoto && primaryPhoto.photo_url) {

            console.log(
                '⭐ PHOTO PRINCIPALE :',
                primaryPhoto.photo_url
            );

            photoElement.src = primaryPhoto.photo_url;

            photoElement.onerror = function () {

                console.error(
                    '❌ Impossible de charger la photo :',
                    this.src
                );

                this.onerror = null;

                if (typeof getDefaultAvatar === 'function') {
                    this.src = getDefaultAvatar();
                }
            };

        } else {

            console.log('📷 Aucune photo approuvée trouvée');

            if (typeof getDefaultAvatar === 'function') {
                photoElement.src = getDefaultAvatar();
            }
        }

        nameElement.textContent = 'Mon profil';

        console.log('✅ Profil flottant chargé');

    } catch (error) {

        console.error(
            '❌ Erreur loadFloatingProfile :',
            error
        );
    }
}
document.addEventListener('DOMContentLoaded', async () => {

    currentUser = await requireAuth();

    if (!currentUser) return;

    await loadFloatingProfile();

startPresence();

await loadProfiles();
    await refreshProfileStatuses();
    document.getElementById('showOfflineProfilesBtn')?.addEventListener('click', () => setPresenceFilter('offline'));
    document.getElementById('showOnlineProfilesBtn')?.addEventListener('click', () => setPresenceFilter('online'));
    window.setInterval(refreshProfileStatuses, 30000);

    document.getElementById('searchBtn')?.addEventListener('click', filterProfiles);
    document.getElementById('resetBtn')?.addEventListener('click', resetFilters);
    document.getElementById('resetBtnAlt')?.addEventListener('click', resetFilters);
    document.getElementById('logoutButton').addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });
});

async function refreshProfileStatuses() {
    if (!window.supabaseClient || !Array.isArray(allProfiles) || allProfiles.length === 0) return;

    const profileIds = [...new Set(allProfiles.map(p => p.id).filter(Boolean))];
    if (profileIds.length === 0) return;

    try {
        const { data, error } = await window.supabaseClient
            .from('profiles')
            .select('id, last_seen')
            .in('id', profileIds);

        if (error) {
            console.error('❌ Erreur actualisation statuts :', error);
            return;
        }

        const profilesById = {};
        (data || []).forEach(profile => {
            profilesById[profile.id] = profile;

            const existing = allProfiles.find(p => String(p.id) === String(profile.id));
            if (existing) existing.last_seen = profile.last_seen;
        });

        const statusElements = document.querySelectorAll(
            '.online-status-dot[data-profile-status-id], .profile-presence-badge[data-profile-status-id]'
        );

        statusElements.forEach(element => {
            const profile = profilesById[element.dataset.profileStatusId];
            if (!profile) return;

            const online = isProfileOnline(profile);
            element.classList.toggle('online', online);
            element.classList.toggle('offline', !online);
            element.title = online ? 'En ligne' : 'Hors ligne';

            if (element.classList.contains('profile-presence-badge')) {
                const label = element.querySelector('.profile-presence-label');
                if (label) label.textContent = online ? 'En ligne' : 'Hors ligne';

                element.setAttribute(
                    'aria-label',
                    online
                        ? 'En ligne : afficher les profils déconnectés'
                        : 'Hors ligne : afficher les profils connectés'
                );
            }
        });

    } catch (error) {
        console.error('❌ Erreur refreshProfileStatuses :', error);
    }
}

async function loadProfiles() {
    const loadingContainer = document.getElementById('loadingContainer');
    const profilesContainer = document.getElementById('profilesContainer');
    
    loadingContainer.style.display = 'block';
    profilesContainer.innerHTML = '';

    try {

       const { data, error } = await window.supabaseClient
    .from('profiles')
            .select('*')
            .neq('id', currentUser.id)
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Erreur:', error);
            showAlert('Erreur lors du chargement des profils', 'error');
            loadingContainer.style.display = 'none';
            return;
        }

       allProfiles = data || [];

console.log('🔎 PROFILS CHARGÉS :', allProfiles);

console.log(
    '🔵 CERTIFICATION :',
    allProfiles.map(p => ({
        nom: p.first_name,
        is_verified: p.is_verified,
        type: typeof p.is_verified
    }))
);
allProfiles.forEach(profile => {
    console.log(
        '👤',
        profile.first_name,
        '| is_certified =',
        profile.is_certified,
        '| type =',
        typeof profile.is_certified
    );
});

loadingContainer.style.display = 'none';

        if (allProfiles.length === 0) {
            showNoResults();
        } else {
            displayProfiles(allProfiles);
        }

    } catch (error) {
        console.error('Erreur:', error);
        showAlert('Erreur: ' + error.message, 'error');
        loadingContainer.style.display = 'none';
    }
}

function setPresenceFilter(mode) {
    currentPresenceFilter = mode === 'online' ? 'online' : 'offline';

    const filtered = allProfiles.filter(profile =>
        isProfileOnline(profile) === (currentPresenceFilter === 'online')
    );

    displayProfiles(filtered);
}

function displayProfiles(profiles) {
    const profilesContainer = document.getElementById('profilesContainer');
    const noResultsContainer = document.getElementById('noResultsContainer');

    profilesContainer.innerHTML = '';
    profilesContainer.classList.add('profile-stack');
    noResultsContainer.style.display = 'none';
    isProfileAdvancing = false;

    if (!profiles || profiles.length === 0) {
        showNoResults();
        return;
    }

    profiles.forEach(profile => {
        const age = calculateAge(profile.birth_date);
        const profileCard = createProfileCard(profile, age);
        profilesContainer.appendChild(profileCard);
    });

    updateProfileStack();
}

function updateProfileStack() {
    const container = document.getElementById('profilesContainer');
    if (!container) return;

    const cards = [...container.querySelectorAll('.profile-card')];

    cards.forEach((card, index) => {
        card.classList.remove(
            'is-stack-top',
            'is-stack-next',
            'is-stack-third',
            'is-stack-hidden'
        );

        card.style.zIndex = String(cards.length - index);

        if (index === 0) {
            card.classList.add('is-stack-top');
        } else if (index === 1) {
            card.classList.add('is-stack-next');
        } else if (index === 2) {
            card.classList.add('is-stack-third');
        } else {
            card.classList.add('is-stack-hidden');
        }
    });
}

function advanceProfileCard(profileId, direction) {
    if (isProfileAdvancing) return;

    const container = document.getElementById('profilesContainer');
    if (!container) return;

    const currentCard = container.querySelector('.profile-card.is-stack-top');

    if (!currentCard || currentCard.dataset.profileId !== String(profileId)) {
        return;
    }

    isProfileAdvancing = true;

    currentCard.classList.add(
        direction === 'right' ? 'is-swiping-right' : 'is-swiping-left'
    );

    currentCard.querySelectorAll('button').forEach(button => {
        button.disabled = true;
    });

    window.setTimeout(() => {
        currentCard.remove();
        updateProfileStack();

        if (!container.querySelector('.profile-card')) {
            showNoResults();
        }

        isProfileAdvancing = false;
    }, 380);
}

function getCountryFlag(country) {

    const countries = {
        "Côte d'Ivoire": "🇨🇮",
        "France": "🇫🇷",
        "Sénégal": "🇸🇳",
        "Mali": "🇲🇱",
        "Burkina Faso": "🇧🇫",
        "Guinée": "🇬🇳",
        "Bénin": "🇧🇯",
        "Togo": "🇹🇬",
        "Ghana": "🇬🇭",
        "Nigeria": "🇳🇬",
        "Cameroun": "🇨🇲",
        "Congo": "🇨🇬",
        "République démocratique du Congo": "🇨🇩",
        "Gabon": "🇬🇦",
        "Maroc": "🇲🇦",
        "Algérie": "🇩🇿",
        "Tunisie": "🇹🇳",
        "Canada": "🇨🇦",
        "États-Unis": "🇺🇸",
        "Belgique": "🇧🇪",
        "Suisse": "🇨🇭",
        "Royaume-Uni": "🇬🇧"
    };

    return countries[country] || "";
}


function createProfileCard(profile, age) {
    const card = document.createElement('div');
    card.className = 'profile-card';
    card.dataset.profileId = String(profile.id);

    const verifiedBadge = profile.is_verified === true
        ? `<svg class="facebook-verified-badge" viewBox="0 0 24 24" aria-label="Compte certifié">
               <path fill="#E91E63" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"/>
               <path fill="#fff" d="M10.5 15.5l-3.5-3.5 1.414-1.414L10.5 12.672l6.086-6.086L18 8z"/>
           </svg>`
        : '';

    card.innerHTML = `
        <div class="profile-card-image">
            <img
                class="profile-card-photo"
                alt="Photo de profil"
                loading="lazy"
            >
            <div class="profile-card-photo-shade"></div>

            <button
                type="button"
                class="profile-presence-badge ${isProfileOnline(profile) ? 'online' : 'offline'}"
                data-profile-status-id="${String(profile.id)}"
                aria-label="${isProfileOnline(profile) ? 'En ligne : afficher les profils déconnectés' : 'Hors ligne : afficher les profils connectés'}"
                title="Cliquer pour filtrer les profils selon leur statut">
                <span class="profile-presence-badge-dot"></span>
                <span class="profile-presence-label">${isProfileOnline(profile) ? 'En ligne' : 'Hors ligne'}</span>
            </button>

            <div class="profile-card-identity">
                <div class="profile-card-name-line">
                    <span class="online-status-dot ${isProfileOnline(profile) ? 'online' : 'offline'}" data-profile-status-id="${String(profile.id)}"></span>
                    <span class="profile-card-title"></span>
                    ${verifiedBadge}
                </div>

                <div class="profile-card-country">
                    <span class="profile-card-flag"></span>
                    <span class="profile-card-country-name"></span>
                    <span class="profile-card-meta-separator" aria-hidden="true">•</span>
                    <span class="profile-card-gender"></span>
                </div>
            </div>
        </div>

        <div class="profile-card-actions">
            <button type="button" class="btn-pass" aria-label="Passer ce profil" title="Passer">
                <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true" focusable="false">
                    <path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5"
                          fill="none" stroke="currentColor" stroke-width="2.2"
                          stroke-linecap="round"/>
                </svg>
            </button>
            <button type="button" class="btn-like" aria-label="Aimer ce profil" title="J'aime">
                <svg viewBox="0 0 24 24" width="27" height="27" aria-hidden="true" focusable="false">
                    <path d="M20.8 8.7c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z"
                          fill="currentColor" stroke="currentColor"
                          stroke-width="1.2" stroke-linejoin="round"/>
                </svg>
            </button>
            <button type="button" class="btn-view" aria-label="Voir directement le profil" title="Voir le profil">
                <svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true" focusable="false">
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
                          fill="none" stroke="currentColor" stroke-width="1.9"
                          stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="12" cy="12" r="3"
                            fill="none" stroke="currentColor" stroke-width="1.9"/>
                </svg>
            </button>
            <button type="button" class="btn-message" aria-label="Envoyer un message" title="Envoyer un message">
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
                    <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"
                          fill="none" stroke="currentColor" stroke-width="1.8"
                          stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
        </div>
    `;

    const photo = card.querySelector('.profile-card-photo');
    photo.src = profile.photo_url || 'images/profil-default.jpeg';
    photo.alt = `Photo de ${profile.first_name || 'ce membre'}`;
    photo.onerror = () => {
        photo.onerror = null;
        photo.src = 'images/profil-default.jpeg';
    };

    card.querySelector('.profile-card-title').textContent =
        `${profile.first_name || 'Utilisateur'}, ${age} ans`;

    const country = card.querySelector('.profile-card-country');
    const flag = card.querySelector('.profile-card-flag');
    const countryName = card.querySelector('.profile-card-country-name');
    const separator = card.querySelector('.profile-card-meta-separator');
    const gender = card.querySelector('.profile-card-gender');

    if (profile.country) {
        flag.textContent = getCountryFlag(profile.country);
        countryName.textContent = profile.country;
    } else {
        flag.style.display = 'none';
        countryName.style.display = 'none';
    }

    if (profile.gender === 'Homme' || profile.gender === 'Femme') {
        gender.textContent = profile.gender;
    } else {
        gender.style.display = 'none';
    }

    if (!profile.country || !profile.gender) {
        separator.style.display = 'none';
    }
    if (!profile.country && !profile.gender) {
        country.style.display = 'none';
    }

    const presenceBadge = card.querySelector('.profile-presence-badge');
    presenceBadge.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();

        const profileIsOnline = presenceBadge.classList.contains('online');
        setPresenceFilter(profileIsOnline ? 'offline' : 'online');
    });

    card.querySelector('.btn-pass').addEventListener('click', () => {
        passProfile(profile.id);
    });

    card.querySelector('.btn-like').addEventListener('click', () => {
        likeProfile(profile.id, profile.first_name || 'Utilisateur');
    });

    card.querySelector('.btn-view').addEventListener('click', () => {
        window.location.href =
            `membre-profil.html?id=${encodeURIComponent(profile.id)}`;
    });

    card.querySelector('.btn-message').addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!currentUser || !currentUser.id) {
            showAlert('Connectez-vous pour envoyer un message.', 'info');
            return;
        }

        if (String(currentUser.id) === String(profile.id)) {
            showAlert('Vous ne pouvez pas vous envoyer un message à vous-même.', 'info');
            return;
        }

        startChat(profile.id, profile.first_name || 'Utilisateur');
    });

    return card;
}


async function likeProfile(likedUserId, firstName) {

    console.log('❤️ likeProfile appelée', likedUserId, firstName);
    console.log('👤 Utilisateur connecté :', currentUser.id);
    console.log('🎯 Profil liké :', likedUserId);

    try {

        console.log('🔵 ÉTAPE A : vérification du like existant');

        const {
            data: existingLike,
            error: existingLikeError
        } = await window.supabaseClient
            .from('likes')
            .select('*')
            .eq('user_id', currentUser.id)
            .eq('liked_user_id', likedUserId)
            .maybeSingle();

        console.log('🔵 ÉTAPE B : réponse vérification like');
        console.log('📦 Like existant :', existingLike);
        console.log('❌ Erreur vérification :', existingLikeError);

        if (existingLikeError) {

            console.error(
                '❌ ERREUR LECTURE TABLE LIKES :',
                existingLikeError
            );

            showAlert(
                'Erreur lors de la vérification du like : ' +
                existingLikeError.message,
                'error'
            );

            return;
        }


        if (existingLike) {

            console.log('⚠️ Ce profil est déjà liké');
            console.log('ℹ️ Aucun nouveau like ni notification.');

            return;
        }

        console.log(
            '🟢 ÉTAPE C : aucun like existant, on continue'
        );

        console.log('🟡 ÉTAPE 1 : avant INSERT likes');

        const { error } = await window.supabaseClient
            .from('likes')
            .insert([{
                user_id: currentUser.id,
                liked_user_id: likedUserId
            }]);

        console.log('🟢 ÉTAPE 2 : après INSERT likes');

        if (error) {

            console.error(
                '❌ ERREUR INSERT LIKE :',
                error
            );

            showAlert(
                'Erreur lors du like : ' + error.message,
                'error'
            );

            return;
        }

        console.log('✅ Like enregistré dans la base');
        advanceProfileCard(likedUserId, 'right');

        console.log('🔔 ÉTAPE 3 : création notification');
        console.log('📩 recipient_id :', likedUserId);
        console.log('👤 sender_id :', currentUser.id);

        const notificationData = {

            recipient_id: likedUserId,

            sender_id: currentUser.id,

            type: 'like',

            content: `❤️ ${firstName} a aimé votre profil`,

            data: {
                sender_id: currentUser.id,
                sender_name: firstName,
                profile_id: currentUser.id,
                liked_profile_id: likedUserId
            },

            is_read: false
        };

        console.log(
            '📦 Notification à envoyer :',
            notificationData
        );

        const { error: notificationError } =
            await window.supabaseClient
                .from('notifications')
                .insert([notificationData]);

        if (notificationError) {

            console.error(
                '❌ ERREUR NOTIFICATION :',
                notificationError
            );

            console.error(
                '❌ Message :',
                notificationError.message
            );

            console.error(
                '❌ Code :',
                notificationError.code
            );

            console.error(
                '❌ Details :',
                notificationError.details
            );

            showAlert(
                'Like enregistré, mais notification impossible',
                'error'
            );

        } else {

            console.log(
                '✅ ❤️ NOTIFICATION LIKE CRÉÉE'
            );
        }

        await checkForMatch(likedUserId);

    } catch (error) {

        console.error(
            'Erreur:',
            error
        );

        showAlert(
            'Erreur: ' + error.message,
            'error'
        );
    }
}

async function checkForMatch(likedUserId) {

    try {

        const client = window.supabaseClient;

        if (!client) {
            throw new Error('Client Supabase introuvable');
        }

        console.log('💕 Vérification du match...');
        console.log('👤 Moi :', currentUser.id);
        console.log('❤️ Utilisateur liké :', likedUserId);

        const {
            data: mutualLike,
            error: mutualLikeError
        } = await client
            .from('likes')
            .select('*')
            .eq('user_id', likedUserId)
            .eq('liked_user_id', currentUser.id)
            .maybeSingle();

        if (mutualLikeError) {

            console.error(
                '❌ Erreur vérification du like réciproque :',
                mutualLikeError
            );

            return;
        }

        if (!mutualLike) {

            console.log(
                'ℹ️ Aucun match pour le moment.'
            );

            return;
        }
        console.log('💕 MATCH DÉTECTÉ !');

        const {
            data: currentProfile,
            error: currentProfileError
        } = await client
            .from('profiles')
            .select('first_name, photo_url')
            .eq('id', currentUser.id)
            .maybeSingle();

        if (currentProfileError) {

            console.error(
                '❌ Erreur récupération mon profil :',
                currentProfileError
            );
        }

        const {
            data: otherProfile,
            error: otherProfileError
        } = await client
            .from('profiles')
            .select('first_name, photo_url')
            .eq('id', likedUserId)
            .maybeSingle();

        if (otherProfileError) {

            console.error(
                '❌ Erreur récupération autre profil :',
                otherProfileError
            );
        }

        const myName =
            currentProfile?.first_name ||
            'Utilisateur';

        const otherName =
            otherProfile?.first_name ||
            'Utilisateur';

        console.log(
            '🔔 Création notification MATCH pour l’autre'
        );

        const notificationOtherData = {
            recipient_id: likedUserId,
            sender_id: currentUser.id,
            type: 'match',
            content:
                `C'est un match avec ${myName} ! 💕`,

            data: {

                sender_id: currentUser.id,

                sender_name: myName,

                avatar:
                    currentProfile?.photo_url || null
            },

            is_read: false
        };

        const {
            error: notificationOtherError
        } = await client
            .from('notifications')
            .insert([notificationOtherData]);

        if (notificationOtherError) {

            console.error(
                '❌ Erreur notification MATCH pour l’autre :',
                notificationOtherError
            );

        } else {

            console.log(
                '✅ Notification MATCH créée pour l’autre'
            );
        }

        console.log(
            '🔔 Création notification MATCH pour moi'
        );

        const notificationMeData = {
            recipient_id: currentUser.id,
            sender_id: likedUserId,
            type: 'match',

            content:
                `C'est un match avec ${otherName} ! 💕`,

            data: {

                sender_id: likedUserId,

                sender_name: otherName,

                avatar:
                    otherProfile?.photo_url || null
            },

            is_read: false
        };

        const {
            error: notificationMeError
        } = await client
            .from('notifications')
            .insert([notificationMeData]);

        if (notificationMeError) {

            console.error(
                '❌ Erreur notification MATCH pour moi :',
                notificationMeError
            );

        } else {

            console.log(
                '✅ Notification MATCH créée pour moi'
            );
        }

        showAlert(
            '🎉 C\'est un MATCH ! Allez voir vos messages !',
            'success'
        );

    } catch (error) {

        console.error(
            '❌ Erreur lors de la vérification du match :',
            error
        );
    }
}

function passProfile(profileId) {
    advanceProfileCard(profileId, 'left');
}

async function recordProfileView(profileId) {

    if (!currentUser || !window.supabaseClient) {
        return;
    }

    // 🚫 Ne pas enregistrer sa propre consultation
    if (currentUser.id === profileId) {
        return;
    }

    try {

        console.log('========== VISITE ==========');
        console.log('currentUser.id :', currentUser.id);
        console.log('profileId :', profileId);
        console.log('============================');

        const { error } =
            await window.supabaseClient.rpc(
                'record_profile_view',
                {
                    p_profile_id: profileId
                }
            );

        if (error) {
            console.error(
                '❌ Erreur RPC consultation :',
                error
            );
            return;
        }

        console.log(
            '👀 Consultation enregistrée avec succès'
        );

    } catch (error) {

        console.error(
            '❌ Erreur recordProfileView :',
            error
        );
    }
}
async function viewProfile(userId) {
try {
await recordProfileView(userId);

    const { data: profile, error: profileError } =
        await window.supabaseClient
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();

    if (profileError) {
        console.error('❌ Erreur profil:', profileError);
        showAlert('Erreur lors du chargement du profil', 'error');
        return;
    }

    const { data: photos, error: photosError } =
        await window.supabaseClient
            .from('profile_photos')
            .select('*')
            .eq('profile_id', userId)
            .order('is_primary', { ascending: false })
            .order('created_at', { ascending: true });

    if (photosError) {
        console.error('❌ Erreur photos:', photosError);
    }

    let profilePhotos = photos || [];

    if (profilePhotos.length === 0 && profile.photo_url) {
        profilePhotos = [{
            id: 'profile-main',
            photo_url: profile.photo_url,
            is_primary: true
        }];
    }

    const age = calculateAge(profile.birth_date);

    const modal = document.createElement('div');

    modal.className = 'profile-modal-overlay';

    let currentPhotoIndex = 0;


    const getPhotoUrl = (index) => {

        if (profilePhotos.length === 0) {
           return 'images/profil-default.jpeg';
        }

        return profilePhotos[index].photo_url;
    };

    modal.innerHTML = `

        <div class="profile-modal">

            <!-- FERMER -->

            <button
                type="button"
                class="profile-modal-close"
                id="closeProfileModal"
                aria-label="Fermer"
            >
                ✕
            </button>

            <div class="profile-modal-gallery">

                <img
                    id="profileGalleryImage"
                    src="${getPhotoUrl(0)}"
                    alt="${profile.first_name || 'Profil'}"
                    class="profile-modal-main-image"
                >

                ${
                    profilePhotos.length > 1
                    ? `
                        <button
                            type="button"
                            id="prevPhotoBtn"
                            class="profile-gallery-arrow profile-gallery-prev"
                            aria-label="Photo précédente"
                        >
                            ‹
                        </button>

                        <button
                            type="button"
                            id="nextPhotoBtn"
                            class="profile-gallery-arrow profile-gallery-next"
                            aria-label="Photo suivante"
                        >
                            ›
                        </button>
                    `
                    : ''
                }

                <div
                    id="photoCounterModal"
                    class="profile-photo-counter"
                >
                    ${
                        profilePhotos.length > 0
                        ? `1 / ${profilePhotos.length}`
                        : '0 / 0'
                    }
                </div>

            </div>

            ${
                profilePhotos.length > 1
                ? `
                    <div
                        id="photoThumbnails"
                        class="profile-photo-thumbnails"
                    >

                        ${profilePhotos.map((photo, index) => `
                            <img
                                src="${photo.photo_url}"
                                data-index="${index}"
                                class="profile-photo-thumbnail ${index === 0 ? 'active' : ''}"
                                alt="Photo ${index + 1}"
                              onerror="this.src='images/profil-default.jpeg'"
                            >
                        `).join('')}

                    </div>
                `
                : ''
            }

            <div class="profile-modal-identity">

                <div class="profile-modal-name">

                    <h2>
                        ${profile.first_name || 'Utilisateur'}, ${age} ans
                    </h2>

                    ${
                        profile.is_verified === true
                        ? `
                            <svg
                                class="profile-modal-verified"
                                viewBox="0 0 24 24"
                                width="21"
                                height="21"
                                title="Compte certifié"
                            >
                                <path
                                    fill="#1877F2"
                                    d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"
                                />
                                <path
                                    fill="#FFFFFF"
                                    d="M10.5 15.5l-3.5-3.5 1.414-1.414L10.5 12.672l6.086-6.086L18 8z"
                                />
                            </svg>
                        `
                        : ''
                    }

                </div>


                <p class="profile-modal-location">
                    📍 ${profile.city || 'Ville non renseignée'}${profile.country ? ', ' + profile.country : ''}
                </p>

            </div>

            <section class="profile-info-box spiritual-box">

                <div class="profile-info-list">

                    <div>
                        <strong>Dénomination</strong>
                        <span>${profile.denomination || 'Non spécifié'}</span>
                    </div>

                    <div>
                        <strong>Fréquence à l'église</strong>
                        <span>${profile.church_frequency || 'Non spécifié'}</span>
                    </div>

                    <div>
                        <strong>Engagement</strong>
                        <span>${profile.faith_engagement || 'Non spécifié'}</span>
                    </div>

                    ${
                        profile.favorite_verse
                        ? `
                            <div>
                                <strong>Verset préféré</strong>
                                <span>"${profile.favorite_verse}"</span>
                            </div>
                        `
                        : ''
                    }

                </div>

            </section>

            ${
                profile.bio
                ? `
                    <section class="profile-info-box about-box">

                        <h3>
                            💭 À propos
                        </h3>

                        <p>
                            ${profile.bio}
                        </p>

                    </section>
                `
                : ''
            }

            ${
                profile.looking_for
                ? `
                    <section class="profile-info-box looking-box">

                        <h3>
                            💕 Ce qu'il/elle recherche
                        </h3>

                        <p>
                            ${profile.looking_for}
                        </p>

                    </section>
                `
                : ''
            }

          <div class="profile-modal-actions">

    <button
        type="button"
        class="profile-modal-like"
        id="modalLikeButton"
    >
        ❤️ Liker
    </button>

    <button
        type="button"
        class="profile-modal-message"
        id="modalMessageButton"
    >
        💬 Message
    </button>

    <button
        type="button"
        class="profile-modal-profile"
        id="modalProfileButton"
    >
        👤 Profil
    </button>

</div>
    `;


    document.body.appendChild(modal);

    const galleryImage =
        modal.querySelector('#profileGalleryImage');

    const counter =
        modal.querySelector('#photoCounterModal');

    const thumbnails =
        modal.querySelectorAll('.profile-photo-thumbnail');


    function showPhoto(index) {

        if (profilePhotos.length === 0) return;

        if (index < 0) {
            index = profilePhotos.length - 1;
        }

        if (index >= profilePhotos.length) {
            index = 0;
        }

        currentPhotoIndex = index;

        galleryImage.src =
            profilePhotos[index].photo_url;

        counter.textContent =
            `${index + 1} / ${profilePhotos.length}`;


        thumbnails.forEach((thumbnail, thumbnailIndex) => {

            thumbnail.classList.toggle(
                'active',
                thumbnailIndex === index
            );

        });

    }


    const prevBtn =
        modal.querySelector('#prevPhotoBtn');

    if (prevBtn) {

        prevBtn.addEventListener(
            'click',
            () => showPhoto(currentPhotoIndex - 1)
        );

    }


    const nextBtn =
        modal.querySelector('#nextPhotoBtn');

    if (nextBtn) {

        nextBtn.addEventListener(
            'click',
            () => showPhoto(currentPhotoIndex + 1)
        );

    }

    thumbnails.forEach(thumbnail => {

        thumbnail.addEventListener(
            'click',
            () => {

                showPhoto(
                    parseInt(
                        thumbnail.dataset.index
                    )
                );

            }
        );

    });

    const closeBtn =
        modal.querySelector('#closeProfileModal');

    closeBtn.addEventListener(
        'click',
        () => modal.remove()
    );

    modal.addEventListener(
        'click',
        function(event) {

            if (event.target === modal) {
                modal.remove();
            }

        }
    );

    const likeButton =
        modal.querySelector('#modalLikeButton');

    likeButton.addEventListener(
        'click',
        async function() {

            await likeProfile(
                profile.id,
                profile.first_name
            );

            modal.remove();

        }
    );

    const messageButton =
        modal.querySelector('#modalMessageButton');

    messageButton.addEventListener(
        'click',
        function() {

            startChat(
                profile.id,
                profile.first_name
            );

            modal.remove();

        }
    );

const profileButton =
    modal.querySelector('#modalProfileButton');

if (profileButton) {

    profileButton.addEventListener(
        'click',
        function() {

            modal.remove();

            window.location.href =
                `membre-profil.html?id=${encodeURIComponent(profile.id)}`;

        }
    );

}


    function handleKeyboard(event) {

        if (!document.body.contains(modal)) {

            document.removeEventListener(
                'keydown',
                handleKeyboard
            );

            return;
        }


        if (event.key === 'ArrowLeft') {
            showPhoto(currentPhotoIndex - 1);
        }


        if (event.key === 'ArrowRight') {
            showPhoto(currentPhotoIndex + 1);
        }


        if (event.key === 'Escape') {
            modal.remove();
        }

    }

    document.addEventListener(
        'keydown',
        handleKeyboard
    );

    const observer =
        new MutationObserver(() => {

            if (!document.body.contains(modal)) {

                document.removeEventListener(
                    'keydown',
                    handleKeyboard
                );

                observer.disconnect();

            }

        });

    observer.observe(
        document.body,
        {
            childList: true
        }
    );


} catch (error) {

    console.error(
        '❌ Erreur viewProfile:',
        error
    );

    showAlert(
        'Erreur : ' + error.message,
        'error'
    );

}


}

function startChat(userId, userName) {
    // Rediriger vers la page des messages avec l'ID de l'utilisateur
    window.location.href = `membre-messages.html?user=${userId}&name=${encodeURIComponent(userName)}`;
}

function filterProfiles() {
    const gender = document.getElementById('filterGender').value;
    const denomination = document.getElementById('filterDenomination').value;
    const city = document.getElementById('filterCity').value.toLowerCase();

    let filtered = allProfiles.filter(profile => {
        // Appliquer les filtres
        if (gender && profile.gender !== gender) return false;
        if (denomination && profile.denomination !== denomination) return false;
        if (city && !profile.city.toLowerCase().includes(city)) return false;

        return true;
    });

    if (filtered.length === 0) {
        showNoResults();
    } else {
        displayProfiles(filtered);
        showAlert(`✅ ${filtered.length} profil(s) trouvé(s)`, 'success');
    }
}

function resetFilters() {
    ['filterGender', 'filterDenomination', 'filterCity'].forEach(id => {
        const field = document.getElementById(id);
        if (field) field.value = '';
    });

    displayProfiles(allProfiles);
    showAlert('Filtres réinitialisés', 'success');
}

// ===== AFFICHER "AUCUN RÉSULTAT" =====
function showNoResults() {
    const profilesContainer = document.getElementById('profilesContainer');
    const noResultsContainer = document.getElementById('noResultsContainer');

    profilesContainer.innerHTML = '';
    noResultsContainer.style.display = 'flex';
}

// ===== CALCULER L'ÂGE =====
function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }

    return age;
}

// ===== AFFICHER LES ALERTES =====
function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alertContainer');
    if (!alertContainer) return;

    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alertContainer.innerHTML = '';
    alertContainer.appendChild(alert);

    setTimeout(() => alert.remove(), 5000);
}

// Animation de disparition
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);

async function loadFloatingProfile() {

    const photoElement = document.getElementById('floatingProfilePhoto');
    const nameElement = document.getElementById('floatingProfileName');

    if (!photoElement || !nameElement || !currentUser) {
        return;
    }

    try {

        console.log('👤 Chargement de ma photo...');
        console.log('🆔 Mon ID :', currentUser.id);

        const { data: photos, error: photosError } =
            await window.supabaseClient
                .from('profile_photos')
                .select('photo_url, is_primary, status, created_at')
                .eq('profile_id', currentUser.id)
                .eq('status', 'approved')
                .order('is_primary', {
                    ascending: false
                })
                .order('created_at', {
                    ascending: true
                });

        console.log('📸 PHOTOS TROUVÉES :', photos);

        if (photosError) {

            console.error(
                '❌ Erreur chargement photos :',
                photosError
            );

            return;
        }

        const primaryPhoto =
            photos.find(photo => photo.is_primary) ||
            photos[0];

        if (primaryPhoto && primaryPhoto.photo_url) {

            console.log(
                '⭐ Photo principale trouvée :',
                primaryPhoto.photo_url
            );

            photoElement.src = primaryPhoto.photo_url;

            photoElement.onerror = function () {

                console.error(
                    '❌ Impossible de charger cette photo'
                );

                this.onerror = null;

                if (typeof getDefaultAvatar === 'function') {
                    this.src = getDefaultAvatar();
                }
            };

        } else {

            console.log(
                '📷 Aucune photo approuvée trouvée'
            );

            if (typeof getDefaultAvatar === 'function') {
                photoElement.src = getDefaultAvatar();
            }
        }

        nameElement.textContent = 'Mon profil';

        console.log('✅ Capsule profil chargée');

    } catch (error) {

        console.error(
            '❌ Erreur loadFloatingProfile :',
            error
        );
    }
}

console.log('✅ search.js chargé avec succès !');
