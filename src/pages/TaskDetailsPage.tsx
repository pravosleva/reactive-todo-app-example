import { For, Show, inject } from '@pravosleva/reactive-engine/dom'
import { useRouter } from '@pravosleva/reactive-engine/router'
import { TodoService } from '../TodoService'

export const TaskDetailsPage = () => {
  const todo = inject(TodoService)
  const router = useRouter()

  return (
    <div>
      <Show
        when={todo.currentTask}
        fallback={<p style={{ color: '#f85149' }}>Задача не найдена</p>}
      >
        {(initialTask) => (
          <div style={{ display: 'grid', gap: '12px' }}>
            <div style={{ fontSize: '12px', color: '#8b949e' }}>
              ID задачи: #{initialTask.id}
            </div>
            <h3 style={{ margin: '0' }}>{() => todo.currentTask.value?.title ?? ''}</h3>

            <div class="chips-row">
              <Show
                when={() => (todo.currentTask.value?.tags.length ?? 0) > 0}
                fallback={<span style={{ color: '#8b949e' }}>Без тегов</span>}
              >
                <For each={() => todo.currentTask.value?.tags ?? []} keyFn={(t) => t}>
                  {(t) => <span class="tag-pill">#{t}</span>}
                </For>
              </Show>
            </div>

            <div>
              Статус:{' '}
              <strong
                style={{
                  color: () => (todo.currentTask.value?.done ? '#10b981' : '#f59e0b'),
                }}
              >
                {() => (todo.currentTask.value?.done ? 'Выполнена' : 'В работе')}
              </strong>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <button
                type="button"
                class="primary"
                onClick={() => todo.toggleTask(initialTask.id)}
              >
                {() => (todo.currentTask.value?.done ? 'Вернуть в работу' : 'Отметить выполненной')}
              </button>
              <button type="button" class="secondary" onClick={() => router.back()}>
                <span class="btn-arrow">←</span>
                Назад
              </button>
            </div>
          </div>
        )}
      </Show>
    </div>
  )
}
