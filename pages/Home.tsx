import React from 'react';
import { Link } from 'react-router-dom';
import { TOOLS } from '../constants';
import { ArrowRight, Download, Zap, Shield, Globe } from 'lucide-react';
import Button from '../components/Button';

const Home: React.FC = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6 pt-10 pb-12">
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent pb-2">
          打造您的终极 <br className="hidden sm:block" />
          <span className="text-primary-600 dark:text-primary-400">家庭影音中心</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
          一站式指南，助您配置 MoviePilot、Emby 和 Jellyfin。
          <br />
          自动化管理，极致视听体验，尽在于此。
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link to="/tool/moviepilot">
            <Button size="lg" className="shadow-lg shadow-primary-500/20">
              开始探索 <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
          <a href="https://github.com/jxxghp/MoviePilot" target="_blank" rel="noreferrer">
             <Button variant="secondary" size="lg">Github 源码</Button>
          </a>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-gray-50 dark:bg-dark-surface p-6 rounded-2xl border border-gray-100 dark:border-dark-border">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl flex items-center justify-center mb-4">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold mb-2">全自动管理</h3>
          <p className="text-gray-600 dark:text-gray-400">
            通过 MoviePilot 实现资源的自动搜索、下载、刮削和整理，无需人工干预。
          </p>
        </div>
        <div className="bg-gray-50 dark:bg-dark-surface p-6 rounded-2xl border border-gray-100 dark:border-dark-border">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl flex items-center justify-center mb-4">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold mb-2">随时随地播放</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Emby 与 Jellyfin 提供强大的流媒体服务，让您在手机、电视、网页上流畅观看。
          </p>
        </div>
        <div className="bg-gray-50 dark:bg-dark-surface p-6 rounded-2xl border border-gray-100 dark:border-dark-border">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-xl flex items-center justify-center mb-4">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold mb-2">隐私安全</h3>
          <p className="text-gray-600 dark:text-gray-400">
            数据完全掌握在自己手中。本地部署 NAS 系统，告别会员费和隐私泄露。
          </p>
        </div>
      </section>

      {/* Tools Showcase */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">核心组件</h2>
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
          {Object.values(TOOLS).map((tool) => (
            <Link 
              key={tool.id} 
              to={`/tool/${tool.id}`}
              className="group relative bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-2xl p-6 hover:shadow-xl hover:border-primary-500/30 transition-all duration-300"
            >
              <div className={`absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r ${
                tool.id === 'moviepilot' ? 'from-blue-400 to-blue-600' : 
                tool.id === 'emby' ? 'from-green-400 to-green-600' : 
                'from-purple-400 to-purple-600'
              }`} />
              <div className="flex items-center gap-4 mb-4">
                {/* Simulated Logo */}
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-xl ${
                   tool.id === 'moviepilot' ? 'bg-blue-500' : 
                   tool.id === 'emby' ? 'bg-green-500' : 
                   'bg-purple-500'
                }`}>
                  {tool.name[0]}
                </div>
                <div>
                  <h3 className="text-xl font-bold group-hover:text-primary-600 transition-colors">{tool.name}</h3>
                  <span className="text-xs font-mono text-gray-400 uppercase">Version Latest</span>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-6 min-h-[48px]">
                {tool.shortDescription}
              </p>
              <div className="flex items-center text-primary-600 dark:text-primary-400 font-medium text-sm group-hover:translate-x-1 transition-transform">
                查看详情与下载 <ArrowRight className="ml-1 w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;