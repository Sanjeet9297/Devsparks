export type EnquiryStatus = "new" | "read" | "replied" | "archived";
export type UserRole = "super_admin" | "admin" | "editor";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  title?: string;
  avatar?: string;
}

export interface UserItem {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  title: string;
  isActive: boolean;
  createdAt: string;
}

export interface EnquiryItem {
  _id: string;
  name: string;
  email: string;
  service: string;
  message: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceItem {
  _id: string;
  title: string;
  description: string;
  icon: string;
  status: "active" | "draft";
  order: number;
  createdAt: string;
}

export interface ProjectItem {
  _id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  status: "live" | "draft";
  thumbnailUrl?: string;
  liveUrl?: string;
  createdAt: string;
}

export interface BlogItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  content: string;
  status: "published" | "draft";
  authorName: string;
  createdAt: string;
}

export interface TestimonialItem {
  _id: string;
  clientName: string;
  company: string;
  quote: string;
  rating: number;
  status: "published" | "hidden";
  createdAt: string;
}

export interface ActivityLogItem {
  _id: string;
  action: string;
  actor: string;
  target?: string;
  tone: "orange" | "blue" | "green" | "purple";
  createdAt: string;
}

export interface SiteSettingsItem {
  siteName: string;
  tagline: string;
  contactEmail: string;
  contactPhone?: string;
  contactLocation?: string;
  instagram: string;
  linkedinUrl?: string;
  githubUrl?: string;
  maintenanceMode: boolean;

  heroTitle?: string;
  heroHighlight?: string;
  heroSubtitle?: string;
  heroImageUrl?: string;
  heroPrimaryCta?: string;
  heroSecondaryCta?: string;

  stats?: { value: string; label: string }[];

  aboutTitle?: string;
  aboutSubtitle?: string;
  aboutStory?: string;
  aboutImageUrl?: string;
  missionText?: string;
  visionText?: string;

  faqs?: { question: string; answer: string }[];
}

export interface DashboardOverview {
  counts: {
    totalEnquiries: number;
    newEnquiries: number;
    totalProjects: number;
    totalBlogs: number;
    totalServices: number;
    totalUsers: number;
  };
  recentEnquiries: EnquiryItem[];
  recentProjects: ProjectItem[];
  activityLogs: ActivityLogItem[];
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export const SERVICE_OPTIONS = [
  "Website design & development",
  "Mobile app development",
  "AI & automation",
  "Custom software / API",
  "E-commerce",
  "SaaS / MVP",
  "Something else",
] as const;

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const ADMIN_TOKEN_KEY = "devsparks_admin_token";
const ADMIN_USER_KEY = "devsparks_admin_user";

export function getAdminToken(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(ADMIN_TOKEN_KEY) || "";
}

export function setAdminToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(ADMIN_TOKEN_KEY, token);
}

export function getCachedAdminUser(): AdminUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ADMIN_USER_KEY);
    return raw ? (JSON.parse(raw) as AdminUser) : null;
  } catch {
    return null;
  }
}

export function setCachedAdminUser(user: AdminUser): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(user));
}

export function clearAdminToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ADMIN_TOKEN_KEY);
  localStorage.removeItem(ADMIN_USER_KEY);
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ""}${parts[1][0] || ""}`.toUpperCase();
}

export function formatRelativeTime(dateStr: string): string {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.max(0, Math.floor(diffMs / 60000));
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs > 1 ? "s" : ""} ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;
  return new Date(dateStr).toLocaleDateString();
}

export class AdminApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AdminApiError";
    this.status = status;
  }
}

export async function adminFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAdminToken();
  const headers = new Headers(options.headers);

  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok || !payload?.success) {
    throw new AdminApiError(
      payload?.message || `Request failed with status ${response.status}`,
      response.status
    );
  }

  return payload as T;
}
