import {
  Home, File, Files, Palette, LayoutGrid, Layers, ShoppingBag, Image, Settings, Monitor, Tablet, Smartphone,
  Undo2, Redo2, Eye, EyeOff, Rocket, Save, Plus, EllipsisVertical, Ellipsis, GripVertical, Search, Sparkles,
  Check, CircleCheck, X, ChevronDown, ChevronRight, ChevronLeft, ExternalLink, Globe, Link, Lock, ShieldCheck,
  Bell, CircleHelp, ChartLine, ChartColumn, Users, User, Mail, CreditCard, Tag, Folder, PenLine, BookOpen, Inbox,
  Upload, Copy, Trash2, Type, AlignLeft, AlignCenter, AlignRight, Box, Star, DollarSign, Cpu, Ticket, Puzzle,
  Blocks, Clock, Cloud, CloudCheck, RefreshCw, Funnel, List, WandSparkles, Crown, Zap, TrendingUp, Menu, Heart,
  Truck, MessageSquare, Info, TriangleAlert, LogOut, Store, Server, Languages, Download, type LucideIcon,
} from "lucide-react";

const MAP = {
  home: Home, file: File, files: Files, palette: Palette, grid: LayoutGrid, layers: Layers, bag: ShoppingBag,
  image: Image, settings: Settings, monitor: Monitor, tablet: Tablet, phone: Smartphone, undo: Undo2, redo: Redo2,
  eye: Eye, eyeoff: EyeOff, rocket: Rocket, save: Save, plus: Plus, more: EllipsisVertical, moreh: Ellipsis,
  drag: GripVertical, search: Search, sparkles: Sparkles, check: Check, checkc: CircleCheck, x: X,
  chevd: ChevronDown, chevr: ChevronRight, chevl: ChevronLeft, ext: ExternalLink, globe: Globe, link: Link,
  lock: Lock, shield: ShieldCheck, bell: Bell, help: CircleHelp, chart: ChartLine, bar: ChartColumn, users: Users,
  user: User, mail: Mail, card: CreditCard, tag: Tag, folder: Folder, pen: PenLine, book: BookOpen, inbox: Inbox,
  upload: Upload, copy: Copy, trash: Trash2, type: Type, align: AlignLeft, alignc: AlignCenter, alignr: AlignRight,
  box: Box, star: Star, dollar: DollarSign, cpu: Cpu, ticket: Ticket, puzzle: Puzzle, blocks: Blocks, clock: Clock,
  cloud: Cloud, cloudcheck: CloudCheck, refresh: RefreshCw, filter: Funnel, list: List, wand: WandSparkles,
  crown: Crown, zap: Zap, trend: TrendingUp, menu: Menu, heart: Heart, truck: Truck, msg: MessageSquare, info: Info,
  alert: TriangleAlert, logout: LogOut, store: Store, server: Server, languages: Languages, download: Download,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof MAP;

export function Icon({ name, size = 16, color, className, style }: {
  name: IconName; size?: number; color?: string; className?: string; style?: React.CSSProperties;
}) {
  const C = MAP[name];
  return <C size={size} strokeWidth={1.8} color={color} className={className} style={{ flex: "none", ...style }} aria-hidden />;
}
