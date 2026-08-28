// ── EnglishCoach — Multilingual translation engine ─────────────────────────
const TRANSLATIONS = {

  // ── ENGLISH ───────────────────────────────────────────────────────────────
  en: {
    // Navigation
    nav_method: 'The method',
    nav_lessons: 'Lessons',
    nav_pricing: 'Pricing',
    nav_reviews: 'Reviews',

    // Header buttons
    btn_login: 'Login',
    btn_signup_free: 'Sign up free',
    btn_logout: 'Logout',
    btn_my_courses: 'My courses',

    // Announcement bar
    announcement_text: 'September enrollment is now open',
    announcement_link: 'See the offer',

    // Hero section
    hero_eyebrow: 'English for real life',
    hero_title: 'Speak English.',
    hero_title_em: 'For real.',
    hero_subtitle: 'A clear method, practical lessons and shadowing to make English a habit — not homework.',
    btn_start_today: 'Start learning today',
    link_discover_method: 'Discover the method',
    proof_learners: '2,400+',
    proof_active: 'active learners',

    // Logo strip
    logo_strip_text: 'A method used by learners in',

    // Method section
    method_eyebrow: 'The method',
    method_title: 'Step by step,',
    method_title_em: 'the breakthrough.',
    method_subtitle: 'Everything you need to make steady progress, without getting lost in the rules.',
    step1_title: 'Set your own pace',
    step1_desc: 'Lessons of 15 to 25 minutes that fit naturally into your real life.',
    step1_link: 'Browse lessons',
    step2_title: 'Listen. Repeat. Speak.',
    step2_desc: 'Shadowing turns every audio into a natural conversation. Your ear opens, your voice follows.',
    step2_link: 'Try the method',
    step3_title: 'See your progress',
    step3_desc: 'Your personal space keeps track of completed lessons, practice time and your next step.',
    step3_link: 'Explore your space',

    // Course section
    course_eyebrow: 'Your space',
    course_title: 'The right lesson,',
    course_title_em: 'right on time.',
    course_desc: 'Access your PDF and audio lesson library from your phone, tablet or computer.',
    course_btn: 'View the library',
    dash_greeting: 'Good morning, Sarah ✦',
    dash_progress_label: 'Your progress',
    dash_week: '+8% this week',

    // Pricing section
    pricing_eyebrow: 'Simple as that',
    pricing_title: 'Start free.',
    pricing_title_em: 'Upgrade when ready.',
    pricing_subtitle: 'No credit card for the free plan. Upgrade anytime to unlock all lessons.',
    plan_free_badge: 'Free forever',
    plan_free_name: 'Starter',
    plan_free_desc: 'Try 2 lessons at no cost.',
    plan_free_f1: '✓ 2 starter lessons (A1)',
    plan_free_f2: '✓ PDF downloads',
    plan_free_f3: '✓ Audio shadowing',
    plan_free_f4: '✗ Full lesson library',
    plan_free_f5: '✗ Progress tracking',
    plan_free_btn: 'Create free account ↗',
    plan_monthly_badge: 'Most popular',
    plan_monthly_name: 'Monthly',
    plan_monthly_desc: 'Full access, cancel anytime.',
    plan_monthly_f1: '✓ All lessons (A1 → C1)',
    plan_monthly_f2: '✓ PDF + Audio downloads',
    plan_monthly_f3: '✓ Progress tracking',
    plan_monthly_f4: '✓ New lessons monthly',
    plan_monthly_f5: '✓ Cancel anytime',
    plan_monthly_btn: 'Start monthly ↗',
    plan_monthly_secure: '✓ Instant access · Secure payment',
    plan_yearly_badge: 'Best value',
    plan_yearly_name: 'Yearly',
    plan_yearly_desc: 'One payment, full year.',
    plan_yearly_f1: '✓ Everything in Monthly',
    plan_yearly_f2: '✓ Priority support',
    plan_yearly_f3: '✓ Offline downloads',
    plan_yearly_f4: '✓ Bonus pronunciation module',
    plan_yearly_f5: '✓ One-time payment',
    plan_yearly_btn: 'Start yearly ↗',
    plan_yearly_secure: '✓ Instant access · Secure payment',
    plan_yearly_save: 'Save $20',

    // Testimonials
    testimonial_eyebrow: 'They are speaking up',
    testimonial_title: 'Progress you can',
    testimonial_title_em: 'actually hear.',

    // Footer
    footer_tagline: 'Speak better. Live bigger.',
    footer_explore: 'Explore',
    footer_contact: 'Get in touch',
    footer_instagram: 'Instagram ↗',
    footer_back_top: 'Back to top ↑',
    footer_copyright: '© 2025 EnglishCoach',
    footer_made: 'Made for curious minds, everywhere.',

    // Modals — Enroll
    modal_enroll_title: 'Start your trial',
    modal_enroll_subtitle: 'Join 2,400+ learners. Cancel anytime.',
    label_name: 'Full name',
    label_email: 'Email address',
    label_plan: 'Choose your plan',
    placeholder_name: 'e.g. Nadia Coulibaly',
    placeholder_email: 'you@example.com',
    plan_monthly_label: '$10 / month',
    plan_monthly_caption: 'Cancel anytime',
    plan_yearly_label: '$100 / year',
    plan_yearly_caption: 'Save $20 — best value',
    btn_start_trial: 'Start my trial →',
    modal_secure: '✓ Instant access · No commitment · Secure payment',

    // Modals — Login
    modal_login_title: 'Welcome back',
    modal_login_subtitle: 'Log in to access your lessons.',
    label_password: 'Password',
    placeholder_password: 'Your password',
    btn_login_submit: 'Log in →',
    link_no_account: 'No account?',
    switch_to_register: 'Create one free',

    // Modals — Register
    modal_register_title: 'Create your account',
    modal_register_subtitle: 'Free forever. No credit card needed.',
    label_choose_plan: 'Choose plan:',
    placeholder_password_min: 'Min. 6 characters',
    plan_free_label: 'Free',
    plan_free_caption: '2 starter lessons',
    btn_create_account: 'Create account →',
    link_have_account: 'Already have an account?',
    switch_to_login: 'Log in',

    // Validation & toast messages
    err_name_required: 'Name is required.',
    err_email_required: 'Email is required.',
    err_email_invalid: 'Please enter a valid email address.',
    err_password_required: 'Password is required.',
    err_password_short: 'Password must be at least 6 characters.',
    toast_account_created: 'Account created! Access your lessons →',
    toast_welcome_back: 'Welcome back,',
    toast_logged_out: 'Logged out',
    toast_enrolled: 'Enrolled successfully!',
    toast_audio_playing: 'Shadowing audio playing',
    toast_audio_paused: 'Audio paused',
    err_email_taken: 'This email is already in use.',
    err_login_failed: 'Invalid email or password.',
    err_network: 'Network error. Please check your connection.',

    // Dashboard
    dash_eyebrow: 'Your learning space',
    dash_page_title: 'Your lessons',
    dash_plan_free: 'Free plan',
    dash_plan_monthly: 'Monthly plan',
    dash_plan_yearly: 'Yearly plan',
    dash_upgrade_title: 'Unlock all lessons',
    dash_upgrade_desc: 'You have access to free starter lessons. Upgrade to unlock the full library.',
    btn_upgrade: 'Upgrade now →',
    tbl_level: 'Level',
    tbl_course: 'Course',
    tbl_description: 'Description',
    tbl_pdf: 'PDF',
    tbl_audio: 'Audio',
    btn_download_pdf: 'Download PDF',
    btn_play_audio: 'Play Audio',
    btn_close_audio: 'Close',
    btn_download_audio: 'Download Audio',
    no_file: '—',
    no_courses_title: 'No courses yet',
    no_courses_desc: "Your coach hasn't added any lessons yet. Check back soon.",
    btn_back_home: 'Back to home',
    err_load_courses: 'Could not load courses.',
    btn_retry: 'Retry',

    // Language picker
    lang_picker_title: 'Choose your language',
    lang_picker_subtitle: 'Choisissez / Elija / Escolha',
    lang_picker_hint: 'You can change this anytime in the menu',
  },

  // ── FRENCH ────────────────────────────────────────────────────────────────
  fr: {
    // Navigation
    nav_method: 'La méthode',
    nav_lessons: 'Les cours',
    nav_pricing: 'Tarifs',
    nav_reviews: 'Avis',

    // Header buttons
    btn_login: 'Connexion',
    btn_signup_free: 'S\'inscrire gratuitement',
    btn_logout: 'Déconnexion',
    btn_my_courses: 'Mes cours',

    // Announcement bar
    announcement_text: 'L\'inscription de septembre est ouverte',
    announcement_link: 'Voir l\'offre',

    // Hero section
    hero_eyebrow: 'L\'anglais pour la vraie vie',
    hero_title: 'Parlez anglais.',
    hero_title_em: 'Pour de vrai.',
    hero_subtitle: 'Une méthode claire, des cours pratiques et le shadowing pour faire de l\'anglais une habitude — pas des devoirs.',
    btn_start_today: 'Commencer aujourd\'hui',
    link_discover_method: 'Découvrir la méthode',
    proof_learners: '2 400+',
    proof_active: 'apprenants actifs',

    // Logo strip
    logo_strip_text: 'Une méthode utilisée par des apprenants à',

    // Method section
    method_eyebrow: 'La méthode',
    method_title: 'Pas à pas,',
    method_title_em: 'la percée.',
    method_subtitle: 'Tout ce qu\'il faut pour progresser régulièrement, sans se perdre dans les règles.',
    step1_title: 'À votre rythme',
    step1_desc: 'Des cours de 15 à 25 minutes qui s\'intègrent naturellement dans votre quotidien.',
    step1_link: 'Voir les cours',
    step2_title: 'Écouter. Répéter. Parler.',
    step2_desc: 'Le shadowing transforme chaque audio en conversation naturelle. Votre oreille s\'ouvre, votre voix suit.',
    step2_link: 'Essayer la méthode',
    step3_title: 'Suivre vos progrès',
    step3_desc: 'Votre espace personnel suit les cours complétés, le temps de pratique et votre prochaine étape.',
    step3_link: 'Explorer votre espace',

    // Course section
    course_eyebrow: 'Votre espace',
    course_title: 'Le bon cours,',
    course_title_em: 'au bon moment.',
    course_desc: 'Accédez à vos cours PDF et audio depuis votre téléphone, tablette ou ordinateur.',
    course_btn: 'Voir la bibliothèque',
    dash_greeting: 'Bonjour, Sarah ✦',
    dash_progress_label: 'Vos progrès',
    dash_week: '+8% cette semaine',

    // Pricing section
    pricing_eyebrow: 'Simple comme bonjour',
    pricing_title: 'Commencez gratuitement.',
    pricing_title_em: 'Passez à la vitesse supérieure.',
    pricing_subtitle: 'Pas de carte bancaire pour le plan gratuit. Mettez à niveau à tout moment.',
    plan_free_badge: 'Gratuit à vie',
    plan_free_name: 'Débutant',
    plan_free_desc: 'Essayez 2 cours gratuitement.',
    plan_free_f1: '✓ 2 cours débutants (A1)',
    plan_free_f2: '✓ Téléchargements PDF',
    plan_free_f3: '✓ Shadowing audio',
    plan_free_f4: '✗ Bibliothèque complète',
    plan_free_f5: '✗ Suivi de progression',
    plan_free_btn: 'Créer un compte gratuit ↗',
    plan_monthly_badge: 'Le plus populaire',
    plan_monthly_name: 'Mensuel',
    plan_monthly_desc: 'Accès complet, résiliable à tout moment.',
    plan_monthly_f1: '✓ Tous les cours (A1 → C1)',
    plan_monthly_f2: '✓ Téléchargements PDF + Audio',
    plan_monthly_f3: '✓ Suivi de progression',
    plan_monthly_f4: '✓ Nouveaux cours chaque mois',
    plan_monthly_f5: '✓ Résiliation à tout moment',
    plan_monthly_btn: 'Commencer le mensuel ↗',
    plan_monthly_secure: '✓ Accès immédiat · Paiement sécurisé',
    plan_yearly_badge: 'Meilleur rapport qualité-prix',
    plan_yearly_name: 'Annuel',
    plan_yearly_desc: 'Un paiement, une année complète.',
    plan_yearly_f1: '✓ Tout le plan Mensuel',
    plan_yearly_f2: '✓ Assistance prioritaire',
    plan_yearly_f3: '✓ Téléchargements hors ligne',
    plan_yearly_f4: '✓ Module de prononciation bonus',
    plan_yearly_f5: '✓ Paiement unique',
    plan_yearly_btn: 'Commencer l\'annuel ↗',
    plan_yearly_secure: '✓ Accès immédiat · Paiement sécurisé',
    plan_yearly_save: 'Économisez 20 $',

    // Testimonials
    testimonial_eyebrow: 'Ils prennent la parole',
    testimonial_title: 'Des progrès qu\'on peut',
    testimonial_title_em: 'vraiment entendre.',

    // Footer
    footer_tagline: 'Parlez mieux. Vivez plus grand.',
    footer_explore: 'Explorer',
    footer_contact: 'Nous contacter',
    footer_instagram: 'Instagram ↗',
    footer_back_top: 'Retour en haut ↑',
    footer_copyright: '© 2025 EnglishCoach',
    footer_made: 'Fait pour les esprits curieux, partout.',

    // Modals — Enroll
    modal_enroll_title: 'Commencer l\'essai',
    modal_enroll_subtitle: 'Rejoignez 2 400+ apprenants. Résiliation à tout moment.',
    label_name: 'Nom complet',
    label_email: 'Adresse e-mail',
    label_plan: 'Choisissez votre plan',
    placeholder_name: 'ex. Nadia Coulibaly',
    placeholder_email: 'vous@exemple.com',
    plan_monthly_label: '10 $ / mois',
    plan_monthly_caption: 'Résiliation à tout moment',
    plan_yearly_label: '100 $ / an',
    plan_yearly_caption: 'Économisez 20 $ — meilleur rapport',
    btn_start_trial: 'Commencer mon essai →',
    modal_secure: '✓ Accès immédiat · Sans engagement · Paiement sécurisé',

    // Modals — Login
    modal_login_title: 'Bon retour',
    modal_login_subtitle: 'Connectez-vous pour accéder à vos cours.',
    label_password: 'Mot de passe',
    placeholder_password: 'Votre mot de passe',
    btn_login_submit: 'Se connecter →',
    link_no_account: 'Pas de compte ?',
    switch_to_register: 'Créer un compte',

    // Modals — Register
    modal_register_title: 'Créer votre compte',
    modal_register_subtitle: 'Gratuit à vie. Pas de carte bancaire nécessaire.',
    label_choose_plan: 'Choisir un plan :',
    placeholder_password_min: 'Min. 6 caractères',
    plan_free_label: 'Gratuit',
    plan_free_caption: '2 cours d\'initiation',
    btn_create_account: 'Créer mon compte →',
    link_have_account: 'Vous avez déjà un compte ?',
    switch_to_login: 'Se connecter',

    // Validation & toast messages
    err_name_required: 'Le nom est requis.',
    err_email_required: 'L\'e-mail est requis.',
    err_email_invalid: 'Veuillez saisir une adresse e-mail valide.',
    err_password_required: 'Le mot de passe est requis.',
    err_password_short: 'Le mot de passe doit comporter au moins 6 caractères.',
    toast_account_created: 'Compte créé ! Accédez à vos cours →',
    toast_welcome_back: 'Bon retour,',
    toast_logged_out: 'Déconnecté',
    toast_enrolled: 'Inscription réussie !',
    toast_audio_playing: 'Lecture du shadowing audio',
    toast_audio_paused: 'Audio en pause',
    err_email_taken: 'Cet e-mail est déjà utilisé.',
    err_login_failed: 'E-mail ou mot de passe invalide.',
    err_network: 'Erreur réseau. Vérifiez votre connexion.',

    // Dashboard
    dash_eyebrow: 'Votre espace d\'apprentissage',
    dash_page_title: 'Vos cours',
    dash_plan_free: 'Plan gratuit',
    dash_plan_monthly: 'Plan mensuel',
    dash_plan_yearly: 'Plan annuel',
    dash_upgrade_title: 'Débloquez tous les cours',
    dash_upgrade_desc: 'Vous avez accès aux cours gratuits. Mettez à niveau pour débloquer toute la bibliothèque.',
    btn_upgrade: 'Mettre à niveau →',
    tbl_level: 'Niveau',
    tbl_course: 'Cours',
    tbl_description: 'Description',
    tbl_pdf: 'PDF',
    tbl_audio: 'Audio',
    btn_download_pdf: 'Télécharger PDF',
    btn_play_audio: 'Écouter',
    btn_close_audio: 'Fermer',
    btn_download_audio: 'Télécharger Audio',
    no_file: '—',
    no_courses_title: 'Aucun cours pour l\'instant',
    no_courses_desc: 'Votre coach n\'a pas encore ajouté de cours. Revenez bientôt.',
    btn_back_home: 'Retour à l\'accueil',
    err_load_courses: 'Impossible de charger les cours.',
    btn_retry: 'Réessayer',

    // Language picker
    lang_picker_title: 'Choisissez votre langue',
    lang_picker_subtitle: 'Choose / Elija / Escolha',
    lang_picker_hint: 'Vous pouvez changer cela à tout moment dans le menu',
  },

  // ── SPANISH ───────────────────────────────────────────────────────────────
  es: {
    // Navigation
    nav_method: 'El método',
    nav_lessons: 'Lecciones',
    nav_pricing: 'Precios',
    nav_reviews: 'Reseñas',

    // Header buttons
    btn_login: 'Iniciar sesión',
    btn_signup_free: 'Registrarse gratis',
    btn_logout: 'Cerrar sesión',
    btn_my_courses: 'Mis cursos',

    // Announcement bar
    announcement_text: 'La inscripción de septiembre ya está abierta',
    announcement_link: 'Ver la oferta',

    // Hero section
    hero_eyebrow: 'Inglés para la vida real',
    hero_title: 'Habla inglés.',
    hero_title_em: 'De verdad.',
    hero_subtitle: 'Un método claro, lecciones prácticas y shadowing para convertir el inglés en un hábito — no en tarea.',
    btn_start_today: 'Empezar hoy',
    link_discover_method: 'Descubrir el método',
    proof_learners: '2.400+',
    proof_active: 'estudiantes activos',

    // Logo strip
    logo_strip_text: 'Un método usado por estudiantes en',

    // Method section
    method_eyebrow: 'El método',
    method_title: 'Paso a paso,',
    method_title_em: 'el avance.',
    method_subtitle: 'Todo lo que necesitas para progresar de forma constante, sin perderte en las reglas.',
    step1_title: 'A tu propio ritmo',
    step1_desc: 'Lecciones de 15 a 25 minutos que encajan naturalmente en tu vida diaria.',
    step1_link: 'Ver lecciones',
    step2_title: 'Escucha. Repite. Habla.',
    step2_desc: 'El shadowing convierte cada audio en una conversación natural. Tu oído se abre, tu voz sigue.',
    step2_link: 'Probar el método',
    step3_title: 'Ve tu progreso',
    step3_desc: 'Tu espacio personal registra las lecciones completadas, el tiempo de práctica y tu próximo paso.',
    step3_link: 'Explorar tu espacio',

    // Course section
    course_eyebrow: 'Tu espacio',
    course_title: 'La lección correcta,',
    course_title_em: 'en el momento justo.',
    course_desc: 'Accede a tu biblioteca de lecciones en PDF y audio desde tu teléfono, tablet u ordenador.',
    course_btn: 'Ver la biblioteca',
    dash_greeting: 'Buenos días, Sarah ✦',
    dash_progress_label: 'Tu progreso',
    dash_week: '+8% esta semana',

    // Pricing section
    pricing_eyebrow: 'Así de simple',
    pricing_title: 'Empieza gratis.',
    pricing_title_em: 'Mejora cuando quieras.',
    pricing_subtitle: 'Sin tarjeta de crédito para el plan gratuito. Mejora en cualquier momento.',
    plan_free_badge: 'Gratis para siempre',
    plan_free_name: 'Inicial',
    plan_free_desc: 'Prueba 2 lecciones sin costo.',
    plan_free_f1: '✓ 2 lecciones iniciales (A1)',
    plan_free_f2: '✓ Descargas PDF',
    plan_free_f3: '✓ Shadowing de audio',
    plan_free_f4: '✗ Biblioteca completa',
    plan_free_f5: '✗ Seguimiento de progreso',
    plan_free_btn: 'Crear cuenta gratuita ↗',
    plan_monthly_badge: 'Más popular',
    plan_monthly_name: 'Mensual',
    plan_monthly_desc: 'Acceso completo, cancela cuando quieras.',
    plan_monthly_f1: '✓ Todas las lecciones (A1 → C1)',
    plan_monthly_f2: '✓ Descargas PDF + Audio',
    plan_monthly_f3: '✓ Seguimiento de progreso',
    plan_monthly_f4: '✓ Nuevas lecciones mensuales',
    plan_monthly_f5: '✓ Cancela cuando quieras',
    plan_monthly_btn: 'Empezar mensual ↗',
    plan_monthly_secure: '✓ Acceso inmediato · Pago seguro',
    plan_yearly_badge: 'Mejor valor',
    plan_yearly_name: 'Anual',
    plan_yearly_desc: 'Un pago, un año completo.',
    plan_yearly_f1: '✓ Todo lo del plan Mensual',
    plan_yearly_f2: '✓ Soporte prioritario',
    plan_yearly_f3: '✓ Descargas sin conexión',
    plan_yearly_f4: '✓ Módulo de pronunciación bonus',
    plan_yearly_f5: '✓ Pago único',
    plan_yearly_btn: 'Empezar anual ↗',
    plan_yearly_secure: '✓ Acceso inmediato · Pago seguro',
    plan_yearly_save: 'Ahorra $20',

    // Testimonials
    testimonial_eyebrow: 'Ellos hablan',
    testimonial_title: 'Progreso que se puede',
    testimonial_title_em: 'escuchar de verdad.',

    // Footer
    footer_tagline: 'Habla mejor. Vive más grande.',
    footer_explore: 'Explorar',
    footer_contact: 'Contacto',
    footer_instagram: 'Instagram ↗',
    footer_back_top: 'Volver arriba ↑',
    footer_copyright: '© 2025 EnglishCoach',
    footer_made: 'Hecho para mentes curiosas, en todas partes.',

    // Modals — Enroll
    modal_enroll_title: 'Comenzar mi prueba',
    modal_enroll_subtitle: 'Únete a 2.400+ estudiantes. Cancela cuando quieras.',
    label_name: 'Nombre completo',
    label_email: 'Correo electrónico',
    label_plan: 'Elige tu plan',
    placeholder_name: 'ej. Nadia Coulibaly',
    placeholder_email: 'tu@ejemplo.com',
    plan_monthly_label: '$10 / mes',
    plan_monthly_caption: 'Cancela cuando quieras',
    plan_yearly_label: '$100 / año',
    plan_yearly_caption: 'Ahorra $20 — mejor valor',
    btn_start_trial: 'Comenzar mi prueba →',
    modal_secure: '✓ Acceso inmediato · Sin compromiso · Pago seguro',

    // Modals — Login
    modal_login_title: 'Bienvenido de vuelta',
    modal_login_subtitle: 'Inicia sesión para acceder a tus lecciones.',
    label_password: 'Contraseña',
    placeholder_password: 'Tu contraseña',
    btn_login_submit: 'Iniciar sesión →',
    link_no_account: '¿Sin cuenta?',
    switch_to_register: 'Crear una gratis',

    // Modals — Register
    modal_register_title: 'Crear tu cuenta',
    modal_register_subtitle: 'Gratis para siempre. Sin tarjeta de crédito.',
    label_choose_plan: 'Elige un plan:',
    placeholder_password_min: 'Mín. 6 caracteres',
    plan_free_label: 'Gratis',
    plan_free_caption: '2 lecciones iniciales',
    btn_create_account: 'Crear mi cuenta →',
    link_have_account: '¿Ya tienes una cuenta?',
    switch_to_login: 'Iniciar sesión',

    // Validation & toast messages
    err_name_required: 'El nombre es obligatorio.',
    err_email_required: 'El correo electrónico es obligatorio.',
    err_email_invalid: 'Por favor, introduce un correo electrónico válido.',
    err_password_required: 'La contraseña es obligatoria.',
    err_password_short: 'La contraseña debe tener al menos 6 caracteres.',
    toast_account_created: '¡Cuenta creada! Accede a tus lecciones →',
    toast_welcome_back: '¡Bienvenido de vuelta,',
    toast_logged_out: 'Sesión cerrada',
    toast_enrolled: '¡Inscripción exitosa!',
    toast_audio_playing: 'Reproduciendo shadowing de audio',
    toast_audio_paused: 'Audio pausado',
    err_email_taken: 'Este correo electrónico ya está en uso.',
    err_login_failed: 'Correo electrónico o contraseña no válidos.',
    err_network: 'Error de red. Comprueba tu conexión.',

    // Dashboard
    dash_eyebrow: 'Tu espacio de aprendizaje',
    dash_page_title: 'Tus lecciones',
    dash_plan_free: 'Plan gratuito',
    dash_plan_monthly: 'Plan mensual',
    dash_plan_yearly: 'Plan anual',
    dash_upgrade_title: 'Desbloquea todas las lecciones',
    dash_upgrade_desc: 'Tienes acceso a las lecciones gratuitas. Mejora para desbloquear toda la biblioteca.',
    btn_upgrade: 'Mejorar ahora →',
    tbl_level: 'Nivel',
    tbl_course: 'Curso',
    tbl_description: 'Descripción',
    tbl_pdf: 'PDF',
    tbl_audio: 'Audio',
    btn_download_pdf: 'Descargar PDF',
    btn_play_audio: 'Reproducir',
    btn_close_audio: 'Cerrar',
    btn_download_audio: 'Descargar Audio',
    no_file: '—',
    no_courses_title: 'Sin cursos aún',
    no_courses_desc: 'Tu coach aún no ha añadido lecciones. Vuelve pronto.',
    btn_back_home: 'Volver al inicio',
    err_load_courses: 'No se pudieron cargar los cursos.',
    btn_retry: 'Reintentar',

    // Language picker
    lang_picker_title: 'Elige tu idioma',
    lang_picker_subtitle: 'Choose / Choisissez / Escolha',
    lang_picker_hint: 'Puedes cambiar esto en cualquier momento en el menú',
  },

  // ── PORTUGUESE ────────────────────────────────────────────────────────────
  pt: {
    // Navigation
    nav_method: 'O método',
    nav_lessons: 'Aulas',
    nav_pricing: 'Preços',
    nav_reviews: 'Avaliações',

    // Header buttons
    btn_login: 'Entrar',
    btn_signup_free: 'Cadastrar-se grátis',
    btn_logout: 'Sair',
    btn_my_courses: 'Meus cursos',

    // Announcement bar
    announcement_text: 'As inscrições de setembro estão abertas',
    announcement_link: 'Ver a oferta',

    // Hero section
    hero_eyebrow: 'Inglês para a vida real',
    hero_title: 'Fale inglês.',
    hero_title_em: 'De verdade.',
    hero_subtitle: 'Um método claro, aulas práticas e shadowing para tornar o inglês um hábito — não uma tarefa.',
    btn_start_today: 'Começar hoje',
    link_discover_method: 'Descobrir o método',
    proof_learners: '2.400+',
    proof_active: 'alunos ativos',

    // Logo strip
    logo_strip_text: 'Um método usado por alunos em',

    // Method section
    method_eyebrow: 'O método',
    method_title: 'Passo a passo,',
    method_title_em: 'a virada.',
    method_subtitle: 'Tudo o que você precisa para progredir de forma consistente, sem se perder nas regras.',
    step1_title: 'No seu ritmo',
    step1_desc: 'Aulas de 15 a 25 minutos que se encaixam naturalmente na sua rotina.',
    step1_link: 'Ver as aulas',
    step2_title: 'Ouça. Repita. Fale.',
    step2_desc: 'O shadowing transforma cada áudio em conversa natural. Seu ouvido se abre, sua voz segue.',
    step2_link: 'Experimentar o método',
    step3_title: 'Veja seu progresso',
    step3_desc: 'Seu espaço pessoal acompanha as aulas concluídas, o tempo de prática e seu próximo passo.',
    step3_link: 'Explorar seu espaço',

    // Course section
    course_eyebrow: 'Seu espaço',
    course_title: 'A aula certa,',
    course_title_em: 'na hora certa.',
    course_desc: 'Acesse sua biblioteca de aulas em PDF e áudio pelo celular, tablet ou computador.',
    course_btn: 'Ver a biblioteca',
    dash_greeting: 'Bom dia, Sarah ✦',
    dash_progress_label: 'Seu progresso',
    dash_week: '+8% esta semana',

    // Pricing section
    pricing_eyebrow: 'Simples assim',
    pricing_title: 'Comece grátis.',
    pricing_title_em: 'Evolua quando quiser.',
    pricing_subtitle: 'Sem cartão de crédito para o plano gratuito. Atualize a qualquer momento.',
    plan_free_badge: 'Gratuito para sempre',
    plan_free_name: 'Iniciante',
    plan_free_desc: 'Experimente 2 aulas sem custo.',
    plan_free_f1: '✓ 2 aulas iniciais (A1)',
    plan_free_f2: '✓ Downloads de PDF',
    plan_free_f3: '✓ Shadowing de áudio',
    plan_free_f4: '✗ Biblioteca completa',
    plan_free_f5: '✗ Acompanhamento de progresso',
    plan_free_btn: 'Criar conta gratuita ↗',
    plan_monthly_badge: 'Mais popular',
    plan_monthly_name: 'Mensal',
    plan_monthly_desc: 'Acesso completo, cancele quando quiser.',
    plan_monthly_f1: '✓ Todas as aulas (A1 → C1)',
    plan_monthly_f2: '✓ Downloads de PDF + Áudio',
    plan_monthly_f3: '✓ Acompanhamento de progresso',
    plan_monthly_f4: '✓ Novas aulas todo mês',
    plan_monthly_f5: '✓ Cancele quando quiser',
    plan_monthly_btn: 'Começar mensalmente ↗',
    plan_monthly_secure: '✓ Acesso imediato · Pagamento seguro',
    plan_yearly_badge: 'Melhor custo-benefício',
    plan_yearly_name: 'Anual',
    plan_yearly_desc: 'Um pagamento, um ano completo.',
    plan_yearly_f1: '✓ Tudo do plano Mensal',
    plan_yearly_f2: '✓ Suporte prioritário',
    plan_yearly_f3: '✓ Downloads offline',
    plan_yearly_f4: '✓ Módulo bônus de pronúncia',
    plan_yearly_f5: '✓ Pagamento único',
    plan_yearly_btn: 'Começar anualmente ↗',
    plan_yearly_secure: '✓ Acesso imediato · Pagamento seguro',
    plan_yearly_save: 'Economize $20',

    // Testimonials
    testimonial_eyebrow: 'Eles estão falando',
    testimonial_title: 'Progresso que você pode',
    testimonial_title_em: 'realmente ouvir.',

    // Footer
    footer_tagline: 'Fale melhor. Viva mais.',
    footer_explore: 'Explorar',
    footer_contact: 'Contato',
    footer_instagram: 'Instagram ↗',
    footer_back_top: 'Voltar ao topo ↑',
    footer_copyright: '© 2025 EnglishCoach',
    footer_made: 'Feito para mentes curiosas, em todo lugar.',

    // Modals — Enroll
    modal_enroll_title: 'Começar meu teste',
    modal_enroll_subtitle: 'Junte-se a mais de 2.400 alunos. Cancele quando quiser.',
    label_name: 'Nome completo',
    label_email: 'Endereço de e-mail',
    label_plan: 'Escolha seu plano',
    placeholder_name: 'ex. Nadia Coulibaly',
    placeholder_email: 'voce@exemplo.com',
    plan_monthly_label: '$10 / mês',
    plan_monthly_caption: 'Cancele quando quiser',
    plan_yearly_label: '$100 / ano',
    plan_yearly_caption: 'Economize $20 — melhor custo-benefício',
    btn_start_trial: 'Começar meu teste →',
    modal_secure: '✓ Acesso imediato · Sem compromisso · Pagamento seguro',

    // Modals — Login
    modal_login_title: 'Bem-vindo de volta',
    modal_login_subtitle: 'Entre para acessar suas aulas.',
    label_password: 'Senha',
    placeholder_password: 'Sua senha',
    btn_login_submit: 'Entrar →',
    link_no_account: 'Não tem conta?',
    switch_to_register: 'Criar uma grátis',

    // Modals — Register
    modal_register_title: 'Criar sua conta',
    modal_register_subtitle: 'Gratuito para sempre. Sem cartão de crédito.',
    label_choose_plan: 'Escolha um plano:',
    placeholder_password_min: 'Mín. 6 caracteres',
    plan_free_label: 'Gratuito',
    plan_free_caption: '2 aulas iniciais',
    btn_create_account: 'Criar minha conta →',
    link_have_account: 'Já tem uma conta?',
    switch_to_login: 'Entrar',

    // Validation & toast messages
    err_name_required: 'O nome é obrigatório.',
    err_email_required: 'O e-mail é obrigatório.',
    err_email_invalid: 'Por favor, insira um endereço de e-mail válido.',
    err_password_required: 'A senha é obrigatória.',
    err_password_short: 'A senha deve ter pelo menos 6 caracteres.',
    toast_account_created: 'Conta criada! Acesse suas aulas →',
    toast_welcome_back: 'Bem-vindo de volta,',
    toast_logged_out: 'Sessão encerrada',
    toast_enrolled: 'Inscrição realizada!',
    toast_audio_playing: 'Reproduzindo áudio de shadowing',
    toast_audio_paused: 'Áudio pausado',
    err_email_taken: 'Este e-mail já está em uso.',
    err_login_failed: 'E-mail ou senha inválidos.',
    err_network: 'Erro de rede. Verifique sua conexão.',

    // Dashboard
    dash_eyebrow: 'Seu espaço de aprendizado',
    dash_page_title: 'Suas aulas',
    dash_plan_free: 'Plano gratuito',
    dash_plan_monthly: 'Plano mensal',
    dash_plan_yearly: 'Plano anual',
    dash_upgrade_title: 'Desbloqueie todas as aulas',
    dash_upgrade_desc: 'Você tem acesso às aulas gratuitas. Atualize para desbloquear toda a biblioteca.',
    btn_upgrade: 'Atualizar agora →',
    tbl_level: 'Nível',
    tbl_course: 'Curso',
    tbl_description: 'Descrição',
    tbl_pdf: 'PDF',
    tbl_audio: 'Áudio',
    btn_download_pdf: 'Baixar PDF',
    btn_play_audio: 'Reproduzir',
    btn_close_audio: 'Fechar',
    btn_download_audio: 'Baixar Áudio',
    no_file: '—',
    no_courses_title: 'Nenhum curso ainda',
    no_courses_desc: 'Seu coach ainda não adicionou aulas. Volte em breve.',
    btn_back_home: 'Voltar ao início',
    err_load_courses: 'Não foi possível carregar os cursos.',
    btn_retry: 'Tentar novamente',

    // Language picker
    lang_picker_title: 'Escolha seu idioma',
    lang_picker_subtitle: 'Choose / Choisissez / Elija',
    lang_picker_hint: 'Você pode mudar isso a qualquer momento no menu',
  },
};

// ── Helpers ────────────────────────────────────────────────────────────────────
function getLang() { return localStorage.getItem('ec_lang') || 'en'; }
function setLang(lang) { localStorage.setItem('ec_lang', lang); }

// Apply translations: find all [data-i18n="key"] and set textContent
function applyTranslations(lang) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS['en'];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });
  // Handle [data-i18n-placeholder] for input placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) el.placeholder = t[key];
  });
  // Set html lang attribute
  document.documentElement.lang = lang;
}

// Check if language has been chosen
function hasChosenLang() { return !!localStorage.getItem('ec_lang'); }

// Show the language picker (on first visit)
function showLangPicker() {
  const overlay = document.getElementById('langPickerOverlay');
  if (overlay) {
    overlay.removeAttribute('hidden');
    overlay.classList.add('modal-visible');
  }
}

function hideLangPicker() {
  const overlay = document.getElementById('langPickerOverlay');
  if (overlay) {
    overlay.classList.remove('modal-visible');
    setTimeout(() => overlay.setAttribute('hidden', ''), 300);
  }
}

// Initialize i18n on page load
function initI18n() {
  const lang = getLang();
  applyTranslations(lang);
  // Mark active lang button
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.langBtn === lang);
  });
  // Show language picker on first visit
  if (!hasChosenLang()) {
    setTimeout(showLangPicker, 600);
  }
}

// Export
window.i18n = { getLang, setLang, applyTranslations, initI18n, showLangPicker, hideLangPicker, hasChosenLang, TRANSLATIONS };
