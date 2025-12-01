import React, { useEffect } from 'react';
import Layout from '@theme-original/Layout';
import useIsBrowser from '@docusaurus/useIsBrowser';

export default function LayoutWrapper(props) {
  const isBrowser = useIsBrowser();

  useEffect(() => {
    if (!isBrowser) return;

    // 避免重复初始化 Coze SDK
    if (window.__cozeInitialized) return;
    window.__cozeInitialized = true;

    const script = document.createElement('script');
    script.src =
      'https://lf-cdn.coze.cn/obj/unpkg/flow-platform/chat-app-sdk/1.2.0-beta.13/libs/cn/index.js';
    script.async = true;

    script.onload = async () => {
      if (!window.CozeWebSDK) return;

      // 固定访客 ID，用于会话隔离
      function getVisitorId() {
        const KEY = 'coze_doc_visitor';
        let id = localStorage.getItem(KEY);
        if (!id) {
          if (window.crypto?.randomUUID) {
            id = 'doc_' + window.crypto.randomUUID();
          } else {
            id =
              'doc_' +
              Date.now() +
              '_' +
              Math.random().toString(36).slice(2);
          }
          localStorage.setItem(KEY, id);
        }
        return id;
      }

      // 从后端获取短期 access_token（JWT OAuth）
      async function fetchCozeToken() {
        try {
          const visitorId = getVisitorId();
          const res = await fetch(
            `https://thanks.bt.cn/api/coze/token?session=${encodeURIComponent(
              visitorId,
            )}`,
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

      // 初始化 Coze WebChat
      const cozeClient = new window.CozeWebSDK.WebChatClient({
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
        ui: {
          footer: {
            isShow: true,
            expressionText: 'Powered by 宝塔面板文档',
          },
        },
      });

      // 暴露给全局，方便以后主动调用
      window.__cozeClient = cozeClient;

      // =========================
      //  "有问题请问我" 动效气泡（适配暗黑模式）
      // =========================
      try {
        // 注入样式（只注入一次）
        if (!document.getElementById('bt-coze-hint-style')) {
          const style = document.createElement('style');
          style.id = 'bt-coze-hint-style';
          style.innerHTML = `
.bt-coze-hint {
  position: fixed;
  right: 20px;
  bottom: 90px;
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 13px;
  line-height: 1.4;
  box-shadow: 0 10px 30px rgba(0, 0, 0, .35);
  z-index: 2147483000;
  opacity: 0;
  transform: translateY(8px) scale(.95);
  animation:
    bt-coze-hint-in .35s ease-out forwards,
    bt-coze-hint-breathe 1.6s ease-in-out .4s 6 alternate;
  pointer-events: auto;
  cursor: default;
}

/* 亮色主题下的气泡样式 */
:root[data-theme='light'] .bt-coze-hint {
  background: rgba(15, 23, 42, 0.96);      /* 深色气泡，适合浅色页面 */
  color: #ffffff;
  border: 1px solid rgba(148, 163, 184, 0.5);
}
:root[data-theme='light'] .bt-coze-hint::after {
  border-color: rgba(15, 23, 42, 0.96) transparent transparent transparent;
}

/* 暗色主题下的气泡样式 */
:root[data-theme='dark'] .bt-coze-hint {
  background: rgba(30, 64, 175, 0.95);     /* 深蓝一点，和文档暗色背景拉开层次 */
  color: #e5e7eb;
  border: 1px solid rgba(96, 165, 250, 0.6);
}
:root[data-theme='dark'] .bt-coze-hint::after {
  border-color: rgba(30, 64, 175, 0.95) transparent transparent transparent;
}

.bt-coze-hint::after {
  content: '';
  position: absolute;
  right: 28px;
  bottom: -6px;
  border-width: 6px 6px 0 6px;
  border-style: solid;
}

.bt-coze-hint-hide {
  opacity: 0 !important;
  transform: translateY(8px) scale(.95) !important;
  transition: opacity .35s ease, transform .35s ease;
}

@keyframes bt-coze-hint-in {
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
@keyframes bt-coze-hint-breathe {
  0%   { transform: translateY(0) scale(1); }
  100% { transform: translateY(-3px) scale(1.03); }
}
          `;
          document.head.appendChild(style);
        }

        // 创建气泡元素
        const hint = document.createElement('div');
        hint.className = 'bt-coze-hint';
        hint.textContent = '有问题？可以点右下角的小助手问我～';
        document.body.appendChild(hint);

        // 隐藏气泡
        const hideHint = () => {
          if (!document.body.contains(hint)) return;
          hint.classList.add('bt-coze-hint-hide');
          setTimeout(() => {
            if (document.body.contains(hint)) hint.remove();
          }, 400);
          document.removeEventListener('click', docClickHandler, true);
        };

        // 点击气泡本身：尝试顺手打开小助手 + 隐藏
        hint.addEventListener('click', (e) => {
          e.stopPropagation();
          try {
            if (window.__cozeClient?.showChatBot) {
              window.__cozeClient.showChatBot();
            } else if (window.__cozeClient?.show) {
              window.__cozeClient.show();
            }
          } catch (_) {}
          hideHint();
        });

        // 任意点击（包括点助手按钮）都隐藏提示
        const docClickHandler = (ev) => {
          const target = ev.target;
          if (target && hint.contains(target)) return; // 交给 hint 自己的 click 处理
          hideHint();
        };
        document.addEventListener('click', docClickHandler, true);

        // 若用户完全不点击，8 秒后自动淡出
        setTimeout(() => {
          hideHint();
        }, 8000);
      } catch (e) {
        console.warn('init ask-hint failed', e);
      }
    };

    script.onerror = () => {
      console.error('Coze SDK 加载失败');
    };

    document.body.appendChild(script);
  }, [isBrowser]);

  return <Layout {...props} />;
}
