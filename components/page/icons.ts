import {
  Award, BookOpen, Boxes, Calculator, CalendarCheck, ChartBar, Clock, Cloud, CodeXml, Database, FileCheck,
  FileSpreadsheet, Gauge, Globe, GraduationCap, Handshake, Image, Languages, Layers, LayoutTemplate, LifeBuoy, Lock,
  Mail, MapPin, MonitorSmartphone, Navigation, Package, PenTool, Plug, Printer, QrCode, Receipt, RefreshCw, Rocket,
  Route, Search, Server, Settings2, ShieldCheck, ShoppingCart, Smartphone, Store, Truck, UserCog, Users, Video,
  Wallet, WifiOff, Workflow, type LucideIcon,
} from 'lucide-react';
import type { IconName } from '@/content/pages/types';

export const icons: Record<IconName, LucideIcon> = {
  cart: ShoppingCart, users: Users, store: Store, boxes: Boxes, truck: Truck, calculator: Calculator, userCog: UserCog,
  globe: Globe, receipt: Receipt, qr: QrCode, printer: Printer, languages: Languages, pin: MapPin, route: Route,
  offline: WifiOff, calendarCheck: CalendarCheck, navigation: Navigation, sync: RefreshCw, shield: ShieldCheck,
  phone: Smartphone, code: CodeXml, layout: LayoutTemplate, mail: Mail, server: Server, graduation: GraduationCap,
  sheet: FileSpreadsheet, database: Database, search: Search, rocket: Rocket, support: LifeBuoy, settings: Settings2,
  pen: PenTool, gauge: Gauge, workflow: Workflow, cloud: Cloud, lock: Lock, clock: Clock, package: Package,
  chart: ChartBar, wallet: Wallet, plug: Plug, layers: Layers, devices: MonitorSmartphone, fileCheck: FileCheck,
  handshake: Handshake, book: BookOpen, video: Video, award: Award, image: Image,
};
