import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { TOOLS } from '../constants';
import { Download, CheckCircle, ExternalLink, Github, Monitor, Terminal } from 'lucide-react';
import Button from '../components/Button';

const DocPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  if (!id || !TOOLS[id]) {
    return <Navigate to="/" replace />;
  }

  const tool = TOOLS[id];

  const getDownloadIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'github': return <Github className="w-4 h-4" />;
      case 'docker': return <Terminal className="w-4 h-4" />;
      default: return <Download className="w-4 h-4" />;
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      {/* Header */}
      <div className="mb-12 border-b border-gray-200 dark:border-dark-border pb-10">
        <div className="flex flex-col md:flex-row gap-6 md:items-center mb-6">
            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-lg ${
                tool.id === 'moviepilot' ? 'bg-blue-600 shadow-blue-500/30' : 
                tool.id === 'emby' ? 'bg-green-600 shadow-green-500/30' : 
                'bg-purple-600 shadow-purple-500/30'
            }`}>
              {tool.name[0]}
            </div>
            <div>
               <h1 className="text-4xl font-extrabold tracking-tight mb-2">{tool.name}</h1>
               <p className="text-xl text-gray-500 dark:text-gray-400">{tool.shortDescription}</p>
            </div>
        </div>
        
        <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed">
          <p>{tool.fullDescription}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Main Content (Features) */}
        <div className="lg:col-span-2 space-y-10">
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="bg-primary-600 w-1 h-8 rounded-full inline-block"></span>
              主要功能
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {tool.features.map((feature, idx) => (
                <div key={idx} className="bg-gray-50 dark:bg-dark-surface p-5 rounded-xl border border-gray-100 dark:border-dark-border hover:border-primary-200 dark:hover:border-primary-900 transition-colors">
                  <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary-600" />
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
             <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="bg-primary-600 w-1 h-8 rounded-full inline-block"></span>
              部署建议
            </h2>
            <div className="prose dark:prose-invert bg-gray-900 text-gray-300 p-6 rounded-xl overflow-x-auto">
              <pre className="text-sm font-mono">
{tool.id === 'moviepilot' ? `version: '3'
services:
  moviepilot:
    image: jxxghp/moviepilot:latest
    container_name: moviepilot
    restart: always
    ports:
      - 3000:3000` : 
 tool.id === 'emby' ? `version: '3'
services:
  emby:
    image: emby/embyserver:latest
    container_name: emby
    runtime: nvidia # 如需硬解
    ports:
      - 8096:8096` :
`version: '3'
services:
  jellyfin:
    image: jellyfin/jellyfin:latest
    container_name: jellyfin
    ports:
      - 8096:8096`}
              </pre>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              * 这是一个简单的 Docker Compose 示例。具体配置（Volumes, Environment）请参考官方文档。
            </p>
          </section>
        </div>

        {/* Sidebar (Downloads) */}
        <div className="space-y-8">
          <div className="bg-gray-50 dark:bg-dark-surface rounded-2xl p-6 border border-gray-100 dark:border-dark-border sticky top-24">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Download className="w-5 h-5" />
              下载中心
            </h3>
            <div className="space-y-3">
              {tool.downloads.map((dl, idx) => (
                <a 
                  key={idx} 
                  href={dl.url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="block"
                >
                  <Button variant="outline" className="w-full justify-between group hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400">
                    <span className="flex items-center gap-2">
                      {getDownloadIcon(dl.platform)}
                      {dl.platform}
                    </span>
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Button>
                </a>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 leading-relaxed text-center">
                请始终从官方渠道下载以确保安全。本站提供的链接直接指向官方发布页面。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocPage;