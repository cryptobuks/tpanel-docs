import React, { useEffect } from 'react';
import Layout from '@theme-original/Layout';
import useIsBrowser from '@docusaurus/useIsBrowser';

export default function LayoutWrapper(props) {
  const isBrowser = useIsBrowser();

  useEffect(() => {
    if (!isBrowser) return;

    if (window.__cozeInitialized) return;
    window.__cozeInitialized = true;

    const script = document.createElement('script');
    script.src =
      'https://lf-cdn.coze.cn/obj/unpkg/flow-platform/chat-app-sdk/1.2.0-beta.13/libs/cn/index.js';
    script.async = true;

    script.onload = async () => {
      if (!window.CozeWebSDK) return;

      function getVisitorId() {
        const KEY = 'coze_doc_visitor';
        let id = localStorage.getItem(KEY);
        if (!id) {
          id = window.crypto?.randomUUID
            ? 'doc_' + window.crypto.randomUUID()
            : 'doc_' + Date.now() + '_' + Math.random().toString(36).slice(2);
          localStorage.setItem(KEY, id);
        }
        return id;
      }

      async function fetchCozeToken() {
        try {
          const visitorId = getVisitorId();
          const res = await fetch(
            `https://thanks.bt.cn/api/coze/token?session=${encodeURIComponent(visitorId)}`,
            {
              credentials: 'include',
            },
          );
          if (!res.ok) {
            console.error('获取 Coze access_token 失败', res.status);
            return '';
          }
          const data = await res.json();
          return data.access_token;
        } catch (error) {
          console.error('获取 Coze token 出错:', error);
          return '';
        }
      }

      const visitorId = getVisitorId();
      const token = await fetchCozeToken();
      if (!token) return;

      new window.CozeWebSDK.WebChatClient({
        config: {
          bot_id: '7533828409038880768',
        },
        componentProps: {
          title: '宝塔面板小助手',
          icon: '/img/ai-chat/icon-1.png',
        },
        user: {
          id: visitorId,
          name: '文档访客',
        },
        auth: {
          type: 'token',
          token,
          onRefreshToken: fetchCozeToken,
        },

        // 👇👇 添加 footer（即可显示 Powered by）
        ui: {
          footer: {
            isShow: true,
            expressionText: 'Powered by 宝塔面板文档',
          },
        },
      });
    };

    script.onerror = () => {
      console.error('Coze SDK 加载失败');
    };

    document.body.appendChild(script);
  }, [isBrowser]);

  return <Layout {...props} />;
}
