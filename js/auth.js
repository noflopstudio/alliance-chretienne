


console.log('🚀 auth.js chargé');

// =====================================================
// ALERTES
// =====================================================

function showAlert(message, type = 'info') {

    const alertContainer =
        document.getElementById('alertContainer');

    if (!alertContainer) {
        console.log(`[${type}] ${message}`);
        return;
    }

    const alert = document.createElement('div');

    alert.className = `alert alert-${type}`;
    alert.textContent = message;

    alertContainer.innerHTML = '';
    alertContainer.appendChild(alert);

    setTimeout(() => {
        if (alert && alert.parentNode) {
            alert.remove();
        }
    }, 5000);
}


// =====================================================
// UTILISATEUR CONNECTÉ
// =====================================================

async function getCurrentUser() {

    try {

        if (!window.supabaseClient) {
            console.error('❌ Supabase Client introuvable');
            return null;
        }

        const {
            data,
            error
        } = await window.supabaseClient.auth.getUser();

        if (error) {
            return null;
        }

        return data.user || null;

    } catch (error) {

        console.error(
            '❌ Erreur getCurrentUser:',
            error
        );

        return null;
    }
}

async function isCurrentUserAdmin(user) {
    try {
        if (!user) {
            return false;
        }

        const { data, error } = await window.supabaseClient
            .from('profiles')
            .select('is_admin')
            .eq('id', user.id)
            .single();

        if (error) {
            console.error('❌ Erreur vérification admin:', error);
            return false;
        }

        return data?.is_admin === true;

    } catch (error) {
        console.error('❌ Erreur isCurrentUserAdmin:', error);
        return false;
    }
}
async function logout() {

    console.log('🚪 Déconnexion demandée...');

    try {

        if (!window.supabaseClient) {
            console.error(
                '❌ Supabase Client introuvable'
            );
            return;
        }

        const logoutButtons = [
            document.getElementById('logoutButton'),
            document.getElementById('logoutBtn')
        ];

        logoutButtons.forEach(button => {

            if (button) {
                button.style.pointerEvents = 'none';
                button.textContent = '⏳ Déconnexion...';
            }

        });


        // Déconnexion Supabase
        const { error } =
            await window.supabaseClient.auth.signOut();

        if (error) {

            console.error(
                '❌ Erreur déconnexion:',
                error
            );

            showAlert(
                'Impossible de se déconnecter : ' +
                error.message,
                'error'
            );

            logoutButtons.forEach(button => {

                if (button) {
                    button.style.pointerEvents = 'auto';
                    button.textContent =
                        '🚪 Déconnexion';
                }

            });

            return;
        }


        console.log(
            '✅ Déconnexion Supabase réussie'
        );


        // Nettoyage local
        sessionStorage.clear();


        // Redirection vers login
        window.location.href = 'login.html';


    } catch (error) {

        console.error(
            '❌ Erreur générale déconnexion:',
            error
        );

        showAlert(
            'Erreur lors de la déconnexion.',
            'error'
        );
    }
}


// =====================================================
// VALIDATION INSCRIPTION
// =====================================================

function validateRegisterForm(data) {

    // Regex email correcte
    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(data.email)) {

        showAlert(
            'Veuillez saisir une adresse email valide.',
            'error'
        );

        return false;
    }

    // Mot de passe : obligatoire uniquement pour une inscription classique
    if (!data.isGoogleCompletion) {

        if (!data.password || data.password.length < 8) {
            showAlert(
                'Le mot de passe doit contenir au moins 8 caractères.',
                'error'
            );
            return false;
        }

        if (data.password !== data.confirmPassword) {
            showAlert(
                'Les mots de passe ne correspondent pas.',
                'error'
            );
            return false;
        }
    }


    // Date de naissance et âge
    const birthDate = new Date(data.birthDate);
    const today = new Date();

    if (!data.birthDate || Number.isNaN(birthDate.getTime())) {
        showAlert('Veuillez saisir une date de naissance valide.', 'error');
        return false;
    }

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    if (birthDate > today || age < 18) {

        showAlert(
            'Vous devez avoir au moins 18 ans.',
            'error'
        );

        return false;
    }


    // Préférences de recherche
    const minAge = Number(data.searchMinAge);
    const maxAge = Number(data.searchMaxAge);
    const distance = Number(data.searchDistance);

    if (
        !Number.isInteger(minAge) ||
        !Number.isInteger(maxAge) ||
        minAge < 18 ||
        maxAge > 100 ||
        minAge >= maxAge
    ) {
        showAlert(
            "Vérifiez les âges : minimum 18 ans, maximum 100 ans, et l'âge minimum doit rester inférieur à l'âge maximum.",
            'error'
        );
        return false;
    }

    if (
        !Number.isInteger(distance) ||
        distance < 1 ||
        distance > 1000
    ) {
        showAlert(
            'La distance doit être comprise entre 1 et 1000 km.',
            'error'
        );
        return false;
    }


    // Conditions
    if (!data.agreeTerms) {

        showAlert(
            "Vous devez accepter les conditions d'utilisation.",
            'error'
        );

        return false;
    }


    return true;
}


// =====================================================
// DOM CONTENT LOADED
// =====================================================

document.addEventListener(
    'DOMContentLoaded',
    async () => {

        console.log(
            '🚀 Initialisation auth.js...'
        );


        // =================================================
        // VÉRIFICATION SUPABASE
        // =================================================

        if (!window.supabaseClient) {

            console.error(
                '❌ window.supabaseClient est introuvable.'
            );

            return;
        }

        console.log(
            '✅ Client Supabase détecté'
        );


        // =================================================
        // DÉCONNEXION - LIEN HTML
        // =================================================

        const logoutButton =
            document.getElementById(
                'logoutButton'
            );

        if (logoutButton) {

            console.log(
                '✅ Bouton #logoutButton détecté'
            );

            logoutButton.addEventListener(
                'click',
                async (event) => {

                    event.preventDefault();

                    await logout();
                }
            );
        }


        // =================================================
        // INSCRIPTION
        // =================================================

        const registerForm =
            document.getElementById(
                'registerForm'
            );

        if (registerForm) {

            console.log(
                '📝 Formulaire inscription détecté'
            );


            const isGoogleCompletion =
                new URLSearchParams(window.location.search)
                    .get('complete') === 'google';

            const currentUser = await getCurrentUser();

            if (currentUser && !isGoogleCompletion) {
                window.location.href = 'search.html';
                return;
            }

            if (isGoogleCompletion && !currentUser) {
                window.location.href = 'login.html';
                return;
            }

            if (isGoogleCompletion) {
                const isGoogleUser =
                    currentUser.app_metadata?.provider === 'google' ||
                    currentUser.identities?.some(
                        identity => identity.provider === 'google'
                    );

                if (!isGoogleUser) {
                    showAlert(
                        'Cette étape est réservée aux comptes connectés avec Google.',
                        'error'
                    );
                    window.location.href = 'search.html';
                    return;
                }
            }

            if (isGoogleCompletion) {
                console.log('Google : préparation du profil existant');

                const { data: profile, error } =
                    await window.supabaseClient
                        .from('profiles')
                        .select('*')
                        .eq('id', currentUser.id)
                        .maybeSingle();

                if (error || !profile) {
                    console.error('Impossible de charger le profil :', error);
                    showAlert(
                        'Impossible de récupérer votre profil. Veuillez réessayer.',
                        'error'
                    );
                    return;
                }

                const profileFields = {
                    firstName: 'first_name',
                    birthDate: 'birth_date',
                    gender: 'gender',
                    city: 'city',
                    country: 'country',
                    denomination: 'denomination',
                    churchFrequency: 'church_frequency',
                    faithEngagement: 'faith_engagement',
                    bio: 'bio',
                    lookingFor: 'looking_for',
                    favoriteVerse: 'favorite_verse',
                    searchGender: 'search_gender',
                    searchMinAge: 'search_min_age',
                    searchMaxAge: 'search_max_age',
                    searchDistance: 'search_distance'
                };

                Object.entries(profileFields).forEach(([inputId, field]) => {
                    const input = document.getElementById(inputId);
                    const value = profile[field];

                    if (
                        input &&
                        value !== null &&
                        value !== undefined &&
                        String(value).trim() !== ''
                    ) {
                        input.value = String(value).slice(0, 10);
                    }
                });

                const firstNameInput = document.getElementById('firstName');

                if (!profile.first_name && firstNameInput) {
                    const metadata = currentUser.user_metadata || {};
                    firstNameInput.value =
                        metadata.given_name ||
                        metadata.full_name?.split(' ')[0] ||
                        metadata.name?.split(' ')[0] ||
                        '';
                }

                const emailInput = document.getElementById('email');

                if (emailInput) {
                    emailInput.value = currentUser.email || '';
                    emailInput.readOnly = true;
                }

                ['password', 'confirmPassword'].forEach(id => {
                    const input = document.getElementById(id);

                    if (input) {
                        input.required = false;
                        input.removeAttribute('minlength');

                        const group = input.closest('.form-group');
                        if (group) group.style.display = 'none';
                    }
                });

                const button = registerForm.querySelector('button[type="submit"]');

                if (button) {
                    button.textContent = 'Enregistrer mon profil';
                }

                const heading = registerForm.querySelector('h1, h2');

                if (heading) {
                    heading.textContent = 'Finaliser mon profil';
                }
            }


            registerForm.addEventListener(
                'submit',
                async (event) => {

                    event.preventDefault();


                    // -----------------------------------------
                    // RÉCUPÉRER LES DONNÉES
                    // -----------------------------------------

                    const data = {

                        isGoogleCompletion: isGoogleCompletion,

                        firstName:
                            document
                                .getElementById('firstName')
                                .value
                                .trim(),

                        email:
                            document
                                .getElementById('email')
                                .value
                                .trim(),

                        password:
                            document
                                .getElementById('password')
                                .value,

                        confirmPassword:
                            document
                                .getElementById(
                                    'confirmPassword'
                                )
                                .value,

                        birthDate:
                            document
                                .getElementById(
                                    'birthDate'
                                )
                                .value,

                        gender:
                            document
                                .getElementById(
                                    'gender'
                                )
                                .value,

                        city:
                            document
                                .getElementById('city')
                                .value
                                .trim(),

                        country:
                            document
                                .getElementById(
                                    'country'
                                )
                                .value
                                .trim(),

                        denomination:
                            document
                                .getElementById(
                                    'denomination'
                                )
                                .value,

                        churchFrequency:
                            document
                                .getElementById(
                                    'churchFrequency'
                                )
                                .value,

                        faithEngagement:
                            document
                                .getElementById(
                                    'faithEngagement'
                                )
                                .value,

                        bio:
                            document
                                .getElementById('bio')
                                .value
                                .trim(),

                        lookingFor:
                            document
                                .getElementById(
                                    'lookingFor'
                                )
                                .value
                                .trim(),

                        favoriteVerse:
                            document
                                .getElementById(
                                    'favoriteVerse'
                                )
                                .value
                                .trim(),

                        searchGender:
                            document
                                .getElementById(
                                    'searchGender'
                                )
                                .value,

                        searchMinAge:
                            parseInt(
                                document
                                    .getElementById(
                                        'searchMinAge'
                                    )
                                    .value
                            ),

                        searchMaxAge:
                            parseInt(
                                document
                                    .getElementById(
                                        'searchMaxAge'
                                    )
                                    .value
                            ),

                        searchDistance:
                            parseInt(
                                document
                                    .getElementById(
                                        'searchDistance'
                                    )
                                    .value
                            ),

                        agreeTerms:
                            document
                                .getElementById(
                                    'agreeTerms'
                                )
                                .checked
                    };


                    // -----------------------------------------
                    // VALIDATION
                    // -----------------------------------------

                    if (
                        !validateRegisterForm(data)
                    ) {
                        return;
                    }


                    const submitBtn =
                        registerForm.querySelector(
                            'button[type="submit"]'
                        );

                    const originalText =
                        submitBtn
                            ? submitBtn.textContent
                            : 'Créer mon compte';


                    if (submitBtn) {
                        submitBtn.disabled = true;
                        submitBtn.textContent =
                            'Création en cours...';
                    }


                    try {

                        if (isGoogleCompletion) {
                            console.log('🔄 Mise à jour du profil Google...');

                            const { data: authResult, error: userError } =
                                await window.supabaseClient.auth.getUser();

                            if (userError || !authResult.user) {
                                throw new Error(
                                    'Votre session Google a expiré. Reconnectez-vous.'
                                );
                            }

                            const profilePayload = {
                                first_name: data.firstName,
                                birth_date: data.birthDate,
                                gender: data.gender,
                                city: data.city,
                                country: data.country,
                                denomination: data.denomination,
                                church_frequency: data.churchFrequency,
                                faith_engagement: data.faithEngagement,
                                bio: data.bio,
                                looking_for: data.lookingFor,
                                favorite_verse: data.favoriteVerse || null,
                                search_gender: data.searchGender,
                                search_min_age: data.searchMinAge,
                                search_max_age: data.searchMaxAge,
                                search_distance: data.searchDistance,
                                updated_at: new Date().toISOString()
                            };

                            const { data: updatedProfile, error: updateError } =
                                await window.supabaseClient
                                    .from('profiles')
                                    .update(profilePayload)
                                    .eq('id', authResult.user.id)
                                    .select('id')
                                    .maybeSingle();

                            if (updateError) {
                                throw updateError;
                            }

                            if (!updatedProfile) {
                                throw new Error(
                                    'Aucun profil existant n’a été mis à jour.'
                                );
                            }

                            showAlert(
                                'Votre profil a été complété avec succès !',
                                'success'
                            );

                            window.location.href = 'search.html';
                            return;
                        }

                        console.log(
                            '🔐 Création du compte classique...'
                        );


                        // -------------------------------------
                        // SUPABASE SIGN UP
                        // -------------------------------------

                        const {
                            data: authData,
                            error: authError
                        } =
                            await window
                                .supabaseClient
                                .auth
                                .signUp({

                                    email:
                                        data.email,

                                    password:
                                        data.password,

                                    options: {

                                        data: {

                                            first_name:
                                                data.firstName,

                                            birth_date:
                                                data.birthDate,

                                            gender:
                                                data.gender,

                                            city:
                                                data.city,

                                            country:
                                                data.country,

                                            denomination:
                                                data.denomination,

                                            church_frequency:
                                                data.churchFrequency,

                                            faith_engagement:
                                                data.faithEngagement,

                                            bio:
                                                data.bio,

                                            looking_for:
                                                data.lookingFor,

                                            favorite_verse:
                                                data.favoriteVerse,

                                            search_gender:
                                                data.searchGender,

                                            search_min_age:
                                                data.searchMinAge,

                                            search_max_age:
                                                data.searchMaxAge,

                                            search_distance:
                                                data.searchDistance
                                        }
                                    }
                                });


                        // -------------------------------------
                        // ERREUR
                        // -------------------------------------

                        if (authError) {

                            console.error(
                                '❌ Erreur inscription:',
                                authError
                            );

                            showAlert(
                                "Erreur d'inscription : " +
                                authError.message,
                                'error'
                            );

                            if (submitBtn) {
                                submitBtn.disabled =
                                    false;

                                submitBtn.textContent =
                                    originalText;
                            }

                            return;
                        }


                        // -------------------------------------
                        // UTILISATEUR NON CRÉÉ
                        // -------------------------------------

                        if (!authData.user) {

                            showAlert(
                                'Erreur lors de la création du compte.',
                                'error'
                            );

                            if (submitBtn) {
                                submitBtn.disabled =
                                    false;

                                submitBtn.textContent =
                                    originalText;
                            }

                            return;
                        }


                        console.log(
                            '✅ Compte créé:',
                            authData.user.id
                        );


                        showAlert(
                            '✅ Compte créé avec succès ! Vérifiez votre email pour confirmer votre inscription.',
                            'success'
                        );


                        setTimeout(
                            () => {

                                window.location.href =
                                    'login.html';

                            },
                            2000
                        );

                    } catch (error) {

                        console.error(
                            '❌ Erreur générale:',
                            error
                        );

                        showAlert(
                            'Erreur : ' +
                            error.message,
                            'error'
                        );

                        if (submitBtn) {
                            submitBtn.disabled =
                                false;

                            submitBtn.textContent =
                                originalText;
                        }
                    }
                }
            );
        }


        // =================================================
        // CONNEXION EMAIL
        // =================================================

        const loginForm =
            document.getElementById(
                'loginForm'
            );

        if (loginForm) {

            console.log(
                '🔐 Formulaire connexion détecté'
            );


            // Si déjà connecté
            const currentUser =
                await getCurrentUser();

            if (currentUser) {

                console.log(
                    '👤 Déjà connecté → search.html'
                );

                window.location.href =
                    'search.html';

                return;
            }


            loginForm.addEventListener(
                'submit',
                async (event) => {

                    event.preventDefault();


                    const email =
                        document
                            .getElementById(
                                'loginEmail'
                            )
                            .value
                            .trim();


                    const password =
                        document
                            .getElementById(
                                'loginPassword'
                            )
                            .value;


                    if (!email || !password) {

                        showAlert(
                            'Veuillez remplir tous les champs.',
                            'error'
                        );

                        return;
                    }


                    const submitBtn =
                        loginForm.querySelector(
                            'button[type="submit"]'
                        );


                    const originalText =
                        submitBtn
                            ? submitBtn.textContent
                            : 'Se connecter';


                    if (submitBtn) {
                        submitBtn.disabled = true;
                        submitBtn.textContent =
                            'Connexion en cours...';
                    }


                    try {

                        const {
                            data,
                            error
                        } =
                            await window
                                .supabaseClient
                                .auth
                                .signInWithPassword({

                                    email: email,

                                    password: password
                                });


                        // Erreur
                        if (error) {

                            console.error(
                                '❌ Erreur connexion:',
                                error
                            );

                            showAlert(
                                'Identifiants incorrects. Pas de compte ? Inscrivez-vous !',
                                'error'
                            );

                            if (submitBtn) {
                                submitBtn.disabled =
                                    false;

                                submitBtn.textContent =
                                    originalText;
                            }

                            return;
                        }


                        // Aucun utilisateur
                        if (!data.user) {

                            showAlert(
                                'Erreur de connexion.',
                                'error'
                            );

                            if (submitBtn) {
                                submitBtn.disabled =
                                    false;

                                submitBtn.textContent =
                                    originalText;
                            }

                            return;
                        }


                        console.log(
    '✅ Connexion réussie:',
    data.user.id
);

// Vérifier le rôle du compte
const admin = await isCurrentUserAdmin(data.user);

console.log(
    admin
        ? '👑 Compte administrateur détecté'
        : '👤 Compte membre détecté'
);

showAlert(
    admin
        ? '👑 Connexion administrateur réussie !'
        : '✅ Connexion réussie !',
    'success'
);

// Redirection selon le rôle
setTimeout(() => {

    if (admin) {
        window.location.href = 'admin-dashboard.html';
    } else {
        window.location.href = 'search.html';
    }

}, 800);

} catch (error) {

    console.error(
        '❌ Erreur générale:',
        error
    );

    showAlert(
        'Erreur : ' +
        error.message,
        'error'
    );

    if (submitBtn) {
        submitBtn.disabled = false;

        submitBtn.textContent = originalText;
    }

                    }
                }
            );
        }

        // =================================================
        // MENU UTILISATEUR
        // =================================================

        const loggedUser =
            await getCurrentUser();


        if (
            loggedUser &&
            document.querySelector(
                '.user-menu'
            )
        ) {

            const userMenu =
                document.querySelector(
                    '.user-menu'
                );


            userMenu.innerHTML = `

                <div class="user-info">

                    <span>👤 Connecté</span>

                    <a
                        href="#"
                        id="logoutBtn"
                        style="
                            color: var(--danger-color);
                            font-weight: 600;
                        "
                    >
                        🚪 Déconnexion
                    </a>

                </div>

            `;


            const logoutBtn =
                document.getElementById(
                    'logoutBtn'
                );


            if (logoutBtn) {

                logoutBtn.addEventListener(
                    'click',
                    async (event) => {

                        event.preventDefault();

                        await logout();
                    }
                );
            }
        }

    }
);


console.log(
    '✅ auth.js chargé avec succès !'
);
