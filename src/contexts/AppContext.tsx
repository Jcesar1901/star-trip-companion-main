import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { getCurrentUser, onAuthStateChange, signInWithPassword, signOut } from "@/services/authService";

type Language = "pt" | "en" | "es";

interface Translations {
  [key: string]: { [key: string]: string };
}

const translations: Translations = {
  pt: {
    roteiro: "Roteiro",
    avisos: "Avisos",
    reservas: "Minhas Reservas",
    suporte: "Suporte",
    config: "Config",
    settings: "Configurações",
    settingsSubtitle: "Personalize sua experiência",
    notifications: "Notificações",
    pushNotifications: "Notificações push",
    silentMode: "Modo silencioso",
    app: "App",
    language: "Idioma",
    darkMode: "Modo escuro",
    tripTimeline: "Roteiro da Viagem",
    freeDay: "Dia livre",
    freeDayDesc: "Aproveite para relaxar e explorar!",
    moreDetails: "Mais detalhes",
    lessDetails: "Menos detalhes",
    whatToBring: "O que levar",
    maps: "Maps",
    consultant: "Consultor",
    voucher: "Voucher",
    onMyWay: "Já estou indo",
    onMyWayConfirmed: "Confirmado às",
    onMyWayNotified: "Você avisou que está a caminho",
    onMyWayModalTitle: "Você já está indo para o passeio?",
    onMyWayModalDesc: "Isso ajuda nossa equipe a acompanhar sua chegada.",
    confirm: "Confirmar",
    cancel: "Cancelar",
    login: "Acessar Roteiro",
    loginSubtitle: "Informe seus dados para acessar sua viagem",
    email: "E-mail",
    password: "Senha",
    enter: "Entrar",
    invalidCredentials: "E-mail ou senha inválidos",
    myReservations: "Minhas Reservas",
    myReservationsSubtitle: "Suas viagens e reservas",
    tours: "Passeios",
    transport: "Transporte",
    accommodation: "Hospedagem",
    tripMadeIn: "Viagem realizada em",
    notificationsTitle: "Notificações",
    notificationsSubtitle: "Avisos e atualizações da sua viagem",
    hotelDeparture: "Saída",
    logout: "Sair",
    forgotPassword: "Esqueci minha senha",
  },
  en: {
    roteiro: "Itinerary",
    avisos: "Alerts",
    reservas: "My Bookings",
    suporte: "Support",
    config: "Settings",
    settings: "Settings",
    settingsSubtitle: "Customize your experience",
    notifications: "Notifications",
    pushNotifications: "Push notifications",
    silentMode: "Silent mode",
    app: "App",
    language: "Language",
    darkMode: "Dark mode",
    tripTimeline: "Trip Itinerary",
    freeDay: "Free day",
    freeDayDesc: "Take time to relax and explore!",
    moreDetails: "More details",
    lessDetails: "Less details",
    whatToBring: "What to bring",
    maps: "Maps",
    consultant: "Consultant",
    voucher: "Voucher",
    onMyWay: "On my way",
    onMyWayConfirmed: "Confirmed at",
    onMyWayNotified: "You notified you're on your way",
    onMyWayModalTitle: "Are you heading to the activity?",
    onMyWayModalDesc: "This helps our team track your arrival.",
    confirm: "Confirm",
    cancel: "Cancel",
    login: "Access Itinerary",
    loginSubtitle: "Enter your details to access your trip",
    email: "Email",
    password: "Password",
    enter: "Sign in",
    invalidCredentials: "Invalid email or password",
    myReservations: "My Bookings",
    myReservationsSubtitle: "Your trips and bookings",
    tours: "Tours",
    transport: "Transport",
    accommodation: "Accommodation",
    tripMadeIn: "Trip in",
    notificationsTitle: "Notifications",
    notificationsSubtitle: "Alerts and updates from your trip",
    hotelDeparture: "Departure",
    logout: "Sign out",
    forgotPassword: "Forgot password",
  },
  es: {
    roteiro: "Itinerario",
    avisos: "Avisos",
    reservas: "Mis Reservas",
    suporte: "Soporte",
    config: "Config",
    settings: "Configuración",
    settingsSubtitle: "Personaliza tu experiencia",
    notifications: "Notificaciones",
    pushNotifications: "Notificaciones push",
    silentMode: "Modo silencioso",
    app: "App",
    language: "Idioma",
    darkMode: "Modo oscuro",
    tripTimeline: "Itinerario del Viaje",
    freeDay: "Día libre",
    freeDayDesc: "¡Aprovecha para relajarte y explorar!",
    moreDetails: "Más detalles",
    lessDetails: "Menos detalles",
    whatToBring: "Qué llevar",
    maps: "Mapa",
    consultant: "Consultor",
    voucher: "Voucher",
    onMyWay: "Ya voy en camino",
    onMyWayConfirmed: "Confirmado a las",
    onMyWayNotified: "Avisaste que estás en camino",
    onMyWayModalTitle: "¿Ya vas camino a la actividad?",
    onMyWayModalDesc: "Esto ayuda a nuestro equipo a seguir tu llegada.",
    confirm: "Confirmar",
    cancel: "Cancelar",
    login: "Acceder al Itinerario",
    loginSubtitle: "Ingresa tus datos para acceder a tu viaje",
    email: "Correo electrónico",
    password: "Contraseña",
    enter: "Entrar",
    invalidCredentials: "Correo o contraseña inválidos",
    myReservations: "Mis Reservas",
    myReservationsSubtitle: "Tus viajes y reservas",
    tours: "Paseos",
    transport: "Transporte",
    accommodation: "Alojamiento",
    tripMadeIn: "Viaje en",
    notificationsTitle: "Notificaciones",
    notificationsSubtitle: "Avisos y actualizaciones de tu viaje",
    hotelDeparture: "Salida",
    logout: "Cerrar sesión",
    forgotPassword: "Olvidé mi contraseña",
  },
};

const languageLabels: Record<Language, string> = {
  pt: "Português",
  en: "English",
  es: "Español",
};

interface AppContextType {
  isDark: boolean;
  toggleDark: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  languageLabel: string;
  languages: { value: Language; label: string }[];
  isLoggedIn: boolean;
  authLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  userEmail: string;
  checkins: Record<string, string>;
  doCheckin: (tourId: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isDark, setIsDark] = useState(() => localStorage.getItem("star-dark") === "true");
  const [language, setLang] = useState<Language>(() => (localStorage.getItem("star-lang") as Language) || "pt");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [checkins, setCheckins] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem("star-checkins") || "{}"); } catch { return {}; }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("star-dark", String(isDark));
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem("star-lang", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("star-checkins", JSON.stringify(checkins));
  }, [checkins]);

  useEffect(() => {
    let mounted = true;

    const bootstrapAuth = async () => {
      const user = await getCurrentUser();
      if (!mounted) {
        return;
      }

      setIsLoggedIn(!!user);
      setUserEmail(user?.email || "");
      setAuthLoading(false);
    };

    bootstrapAuth();

    const { data } = onAuthStateChange((_event, session) => {
      if (!mounted) {
        return;
      }

      const user = session?.user || null;
      setIsLoggedIn(!!user);
      setUserEmail(user?.email || "");
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const t = (key: string) => translations[language]?.[key] || translations.pt[key] || key;

  const login = async (email: string, password: string) => {
    const { error, data } = await signInWithPassword(email, password);
    if (error || !data.user) {
      return false;
    }

    setIsLoggedIn(true);
    setUserEmail(data.user.email || email);
    return true;
  };

  const logout = async () => {
    await signOut();
    setIsLoggedIn(false);
    setUserEmail("");
  };

  const doCheckin = (tourId: string) => {
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
    setCheckins((prev) => ({ ...prev, [tourId]: time }));
  };

  return (
    <AppContext.Provider
      value={{
        isDark,
        toggleDark: () => setIsDark((v) => !v),
        language,
        setLanguage: setLang,
        t,
        languageLabel: languageLabels[language],
        languages: Object.entries(languageLabels).map(([value, label]) => ({ value: value as Language, label })),
        isLoggedIn,
        authLoading,
        login,
        logout,
        userEmail,
        checkins,
        doCheckin,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
