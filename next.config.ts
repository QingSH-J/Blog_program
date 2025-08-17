import type { NextConfig } from "next";


const nextConfig = {
  // ！！！！ 添加這一段設定 ！！！！
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
    domains:[
      'images-na.ssl-images-amazon.com',
      'raw.githubusercontent.com',
      'localhost', 
      'example.com', 
      'cdn.example.com', 
      'qingshiyu.com'
    ]
  },
};


export default nextConfig;
