import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import type { Page } from './types';
declare global {
  interface Window {
    __PAGE__?: Page;
  }
}
const root = document.getElementById('root')!;
if (window.__PAGE__) hydrateRoot(root, <App page={window.__PAGE__} />);
else
  fetch('/content.json')
    .then((r) => r.json())
    .then((data) => {
      const pages = data as Record<string, Page>;
      createRoot(root).render(
        <App
          page={
            pages[window.location.pathname] || {
              path: '/404',
              title: 'Страница не найдена',
              html: '',
              text: '',
              group: '',
              children: [],
            }
          }
        />,
      );
    })
    .catch(() => {
      root.textContent =
        'Не удалось загрузить страницу. Пожалуйста, обновите её.';
    });
