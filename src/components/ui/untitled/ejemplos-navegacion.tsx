/*
 * Datos de ejemplo (inventados, en español) para las stories de navegación de aplicación.
 * La estructura imita sidebar-navigation.demo.tsx y header-navigation.demo.tsx de Untitled UI React
 *   (https://github.com/untitleduico/react, licencia MIT, commit bff7606f3ce705f0ba5984f383f11f865024e1f7).
 * No contiene personas ni datos reales. No es contenido del marco de la tesis: solo sirve para ver la librería.
 */
import {
    Archive,
    BarChartSquare02,
    Calendar,
    CheckDone01,
    ClockFastForward,
    File05,
    Folder,
    Grid03,
    HomeLine,
    Inbox01,
    LayoutAlt01,
    LifeBuoy01,
    LineChartUp03,
    LogOut01,
    MessageChatCircle,
    NotificationBox,
    Package,
    PieChart03,
    Rows01,
    Settings01,
    Star01,
    Stars01,
    User01,
    Users01,
    UsersPlus,
} from "@untitledui/icons";
import { Badge, BadgeWithDot } from "@/components/ui/untitled/badge";
import type { NavAccountAction, NavAccountType } from "@/components/ui/untitled/nav-account-card";
import type { NavItemDividerType, NavItemType } from "@/components/ui/untitled/nav-config";

export const navItemsSimple: NavItemType[] = [
    {
        label: "Inicio",
        href: "/",
        icon: HomeLine,
        items: [
            { label: "Resumen", href: "/resumen", icon: Grid03 },
            { label: "Productos", href: "/productos", icon: Package },
            { label: "Equipos", href: "/equipos", icon: Users01 },
        ],
    },
    {
        label: "Tablero",
        href: "/tablero",
        icon: BarChartSquare02,
        items: [
            { label: "Resumen", href: "/tablero/resumen", icon: Grid03 },
            { label: "Avisos", href: "/tablero/avisos", icon: NotificationBox, badge: 10 },
            { label: "Analítica", href: "/tablero/analitica", icon: LineChartUp03 },
            { label: "Reportes guardados", href: "/tablero/reportes-guardados", icon: Star01 },
        ],
    },
    {
        label: "Proyectos",
        href: "/proyectos",
        icon: Rows01,
        items: [
            { label: "Ver todos", href: "/proyectos/todos", icon: Rows01 },
            { label: "Personales", href: "/proyectos/personales", icon: User01 },
            { label: "Del equipo", href: "/proyectos/equipo", icon: Users01 },
            { label: "Compartidos conmigo", href: "/proyectos/compartidos", icon: UsersPlus },
            { label: "Archivo", href: "/proyectos/archivo", icon: Archive },
        ],
    },
    { label: "Tareas", href: "/tareas", icon: CheckDone01, badge: 10 },
    { label: "Reportes", href: "/reportes", icon: PieChart03 },
    { label: "Personas", href: "/personas", icon: Users01 },
];

export const navItemsDualTier: (NavItemType & { icon: NonNullable<NavItemType["icon"]> })[] = [
    {
        label: "Inicio",
        href: "/",
        icon: HomeLine,
        items: [
            { label: "Resumen", href: "/resumen", icon: Grid03 },
            { label: "Productos", href: "/productos", icon: Package },
            { label: "Equipos", href: "/equipos", icon: Users01 },
            { label: "Bandeja de entrada", href: "/bandeja", icon: Inbox01, badge: 4 },
            { label: "Novedades", href: "/novedades", icon: Stars01 },
        ],
    },
    {
        label: "Tablero",
        href: "/tablero",
        icon: BarChartSquare02,
        items: [
            { label: "Resumen", href: "/tablero/resumen", icon: Grid03 },
            { label: "Avisos", href: "/tablero/avisos", icon: NotificationBox, badge: 10 },
            { label: "Analítica", href: "/tablero/analitica", icon: LineChartUp03 },
            { label: "Reportes guardados", href: "/tablero/reportes-guardados", icon: Star01 },
            { label: "Reportes programados", href: "/tablero/reportes-programados", icon: ClockFastForward },
        ],
    },
    {
        label: "Proyectos",
        href: "/proyectos",
        icon: Rows01,
        items: [
            { label: "Ver todos", href: "/proyectos/todos", icon: Rows01 },
            { label: "Personales", href: "/proyectos/personales", icon: User01 },
            { label: "Del equipo", href: "/proyectos/equipo", icon: Users01 },
            { label: "Archivo", href: "/proyectos/archivo", icon: Archive },
        ],
    },
    { label: "Tareas", href: "/tareas", icon: CheckDone01, badge: 10 },
    { label: "Reportes", href: "/reportes", icon: PieChart03 },
    { label: "Personas", href: "/personas", icon: Users01 },
];

export const navItemsWithDividers: (NavItemType | NavItemDividerType)[] = [
    { label: "Inicio", href: "/", icon: HomeLine },
    { label: "Tablero", href: "/tablero", icon: BarChartSquare02 },
    { label: "Proyectos", href: "/proyectos", icon: Rows01 },
    { divider: true },
    {
        label: "Carpetas",
        icon: Folder,
        href: "/carpetas",
        items: [
            { label: "Ver todas", badge: 18, href: "/carpetas/todas" },
            { label: "Recientes", badge: 8, href: "/carpetas/recientes" },
            { label: "Favoritas", badge: 6, href: "/carpetas/favoritas" },
            { label: "Compartidas", badge: 4, href: "/carpetas/compartidas" },
        ],
    },
    { divider: true },
    { label: "Reportes", href: "/reportes", icon: PieChart03 },
    { label: "Configuración", href: "/configuracion", icon: Settings01 },
    {
        label: "Soporte",
        href: "/soporte",
        icon: MessageChatCircle,
        badge: (
            <BadgeWithDot color="success" type="modern" size="sm">
                En línea
            </BadgeWithDot>
        ),
    },
];

export const navItemsWithSectionsSubheadings: Array<{ label: string; items: NavItemType[] }> = [
    {
        label: "General",
        items: [
            { label: "Tablero", href: "/", icon: BarChartSquare02 },
            { label: "Proyectos", href: "/proyectos", icon: Rows01 },
            { label: "Documentos", href: "/documentos", icon: File05 },
            { label: "Calendario", href: "/calendario", icon: Calendar },
        ],
    },
    {
        label: "Equipo",
        items: [
            { label: "Reportes", href: "#reportes", icon: PieChart03 },
            {
                label: "Tareas",
                href: "#tareas",
                icon: CheckDone01,
                badge: (
                    <Badge size="sm" type="modern">
                        8
                    </Badge>
                ),
            },
            { label: "Personas", href: "#personas", icon: Users01 },
        ],
    },
];

export const footerItemsSimple: NavItemType[] = [
    { label: "Configuración", href: "/configuracion", icon: Settings01 },
    {
        label: "Soporte",
        href: "/soporte",
        icon: MessageChatCircle,
        badge: (
            <BadgeWithDot color="success" type="modern" size="sm">
                En línea
            </BadgeWithDot>
        ),
    },
    { label: "Abrir en el navegador", href: "/navegador", icon: LayoutAlt01 },
];

export const footerItemsDualTier: (NavItemType & { icon: NonNullable<NavItemType["icon"]> })[] = [
    { label: "Soporte", href: "/soporte", icon: LifeBuoy01 },
    { label: "Configuración", href: "/configuracion", icon: Settings01 },
];

/** Cuentas de ejemplo (inventadas) para el menú de la cuenta. */
export const cuentasEjemplo: NavAccountType[] = [
    { id: "ana", nombre: "Ana Torres", detalle: "ana@ejemplo.test", iniciales: "AT", estado: "online" },
    { id: "mateo", nombre: "Mateo Vargas", detalle: "mateo@ejemplo.test", iniciales: "MV", estado: "offline" },
];

/** Acciones de ejemplo para el menú de la cuenta; los llamados reciben una función de registro. */
export const accionesEjemplo = (alActivar: (id: string) => void = () => {}): NavAccountAction[] => [
    { id: "perfil", label: "Ver perfil", icon: User01, onAction: () => alActivar("perfil") },
    { id: "salir", label: "Cerrar sesión", icon: LogOut01, onAction: () => alActivar("salir") },
];
