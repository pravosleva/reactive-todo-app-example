export const AboutPage = () => (
  <div style={{ lineHeight: '1.6', fontSize: '14px', color: '#c9d1d9' }}>
    <p style={{ marginTop: '0' }}>
      Этот проект собран на Vite + TypeScript с единственной production-зависимостью{' '}
      <code>@pravosleva/reactive-engine@^3.1.1</code>.
    </p>
    <p>
      Включает Zero-VDOM JSX рендерер (<code>/dom</code>), реактивный роутер (<code>/router</code>
      ), DI-сервисы, computed-фильтры и синхронизацию с <code>localStorage</code>.
    </p>
  </div>
)
