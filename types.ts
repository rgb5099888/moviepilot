export interface NavItem {
  title: string;
  path: string;
  icon?: React.ReactNode;
}

export interface DownloadLink {
  platform: 'Docker' | 'Windows' | 'macOS' | 'Linux' | 'Android' | 'iOS' | 'GitHub';
  url: string;
  icon?: string; // Lucide icon name
}

export interface Feature {
  title: string;
  description: string;
}

export interface ToolData {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  features: Feature[];
  downloads: DownloadLink[];
  logo: string;
  color: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}
