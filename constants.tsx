import React from 'react';
import { DownloadLink, ToolData } from './types';
import { Rocket, Server, Play, Film, ShieldCheck, Zap, Globe, Layers } from 'lucide-react';

export const APP_NAME = "NAS Media Guide";

export const TOOLS: Record<string, ToolData> = {
  moviepilot: {
    id: 'moviepilot',
    name: 'MoviePilot',
    shortDescription: '自动化媒体库管理工具',
    fullDescription: `MoviePilot 是基于 NAStool 部分代码重新设计的媒体库管理工具。它专注于自动化，整合了资源搜索、订阅、下载、整理和通知等功能。配置一次，即可享受完全自动化的观影体验。适合 PT/BT 爱好者，能够与 Emby/Jellyfin 无缝联动。`,
    color: 'text-blue-500',
    logo: 'https://picsum.photos/id/1/200/200', // Placeholder
    features: [
      { title: "自动化整理", description: "自动识别下载的影视资源，重命名并移动到指定目录，保持媒体库整洁。" },
      { title: "站点聚合", description: "支持众多 PT/BT 站点索引，一键搜索全网资源。" },
      { title: "订阅追剧", description: "添加订阅后，自动监控更新并下载，新剧集即时推送到通知渠道。" },
      { title: "多端通知", description: "支持 WeChat, Telegram, Slack 等多种通知方式，随时掌握下载动态。" }
    ],
    downloads: [
      { platform: 'GitHub', url: 'https://github.com/jxxghp/MoviePilot' },
      { platform: 'Docker', url: 'https://hub.docker.com/r/jxxghp/moviepilot' }
    ]
  },
  emby: {
    id: 'emby',
    name: 'Emby',
    shortDescription: '强大的个人媒体服务器',
    fullDescription: `Emby Server 能够自动将您的媒体文件转换为各种设备支持的流媒体格式。它拥有精美的用户界面，强大的元数据抓取能力，以及广泛的客户端支持。虽然核心功能免费，但部分高级功能（如硬件转码、离线下载）需要 Emby Premiere 订阅。`,
    color: 'text-green-500',
    logo: 'https://picsum.photos/id/2/200/200',
    features: [
      { title: "多平台支持", description: "拥有 iOS, Android, Apple TV, Android TV, Samsung, LG 等全平台原生客户端。" },
      { title: "硬件转码", description: "支持利用 CPU/GPU 进行硬件加速转码，流畅播放 4K 视频（需订阅）。" },
      { title: "家长控制", description: "精细的用户权限管理和家长控制功能，适合家庭使用。" },
      { title: "Emby Connect", description: "轻松实现远程访问，无需复杂的网络配置。" }
    ],
    downloads: [
      { platform: 'Windows', url: 'https://emby.media/windows-server.html' },
      { platform: 'Linux', url: 'https://emby.media/linux-server.html' },
      { platform: 'Docker', url: 'https://hub.docker.com/r/emby/embyserver' },
      { platform: 'Android', url: 'https://play.google.com/store/apps/details?id=com.mb.android' }
    ]
  },
  jellyfin: {
    id: 'jellyfin',
    name: 'Jellyfin',
    shortDescription: '永远免费的媒体系统',
    fullDescription: `Jellyfin 是 Emby 3.5.2 版本的开源分支，致力于构建一个完全免费、无广告、无追踪的媒体系统。它继承了 Emby 的大部分核心功能，并完全解锁了硬件转码等高级特性。如果您注重隐私且不想支付订阅费用，Jellyfin 是最佳选择。`,
    color: 'text-purple-500',
    logo: 'https://picsum.photos/id/3/200/200',
    features: [
      { title: "完全免费", description: "没有付费墙，没有高级订阅，所有功能开箱即用。" },
      { title: "开源透明", description: "代码完全开源，由社区驱动开发，不用担心隐私泄露。" },
      { title: "硬件加速", description: "免费支持 NVENC, AMF, QSV, VAAPI 等多种硬件加速技术。" },
      { title: "SyncPlay", description: "支持与朋友远程同步观看电影，共享欢乐时光。" }
    ],
    downloads: [
      { platform: 'Windows', url: 'https://jellyfin.org/downloads/windows' },
      { platform: 'Docker', url: 'https://hub.docker.com/r/jellyfin/jellyfin' },
      { platform: 'macOS', url: 'https://jellyfin.org/downloads/macos' },
      { platform: 'GitHub', url: 'https://github.com/jellyfin/jellyfin' }
    ]
  }
};
