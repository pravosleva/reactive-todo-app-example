import { inject } from '@pravosleva/reactive-engine/dom'
import { Link, RouterView } from '@pravosleva/reactive-engine/router'
import { TodoService } from './TodoService'

export const App = () => {
  const todo = inject(TodoService)

  return (
    <div class="card">
      <nav>
        <div class="nav-links">
          <Link to="/" exact class="nav-link">
            Задачи
          </Link>
          <Link to="/about" class="nav-link">
            О движке
          </Link>
        </div>

        <label class="sync-toggle" title="Сохранять задачи в localStorage браузера">
          <input type="checkbox" checked={todo.syncEnabled} onChange={todo.toggleSync} />
          <span>{() => (todo.syncEnabled.value ? '💾 LocalStorage: ВКЛ' : '💾 LocalStorage: ВЫКЛ')}</span>
        </label>
      </nav>

      <RouterView fallback={<p>Страница не найдена (404)</p>} />
    </div>
  )
}
