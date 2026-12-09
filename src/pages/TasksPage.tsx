import { For, Show, inject } from '@pravosleva/reactive-engine/dom'
import { Link } from '@pravosleva/reactive-engine/router'
import { TodoService } from '../TodoService'

export const TasksPage = () => {
  const todo = inject(TodoService)

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <strong>Список задач</strong>
        <span class="badge">{todo.stats}</span>
      </div>

      {/* Форма создания задачи */}
      <div class="form-box">
        <div class="input-row">
          <input
            type="text"
            class={() => (todo.errorMsg.value ? 'invalid' : '')}
            placeholder="Описание новой задачи..."
            value={todo.draft}
            onInput={(e: Event) => todo.onDraftInput((e.target as HTMLInputElement).value)}
            onKeydown={(e: KeyboardEvent) => {
              if (e.key === 'Enter') todo.addTask()
            }}
          />
          <button type="button" class="primary" onClick={todo.addTask}>
            Добавить
          </button>
        </div>

        <Show when={() => Boolean(todo.errorMsg.value)}>
          <div class="error-banner">⚠ {todo.errorMsg}</div>
        </Show>

        <div class="chips-row">
          <span style={{ color: '#8b949e' }}>Теги:</span>
          <For each={todo.availableTags} keyFn={(tag) => tag}>
            {(tag) => (
              <button
                type="button"
                class={() => `chip ${todo.selectedDraftTags.value.has(tag) ? 'selected' : ''}`}
                onClick={() => todo.toggleDraftTag(tag)}
              >
                #{tag}
              </button>
            )}
          </For>
        </div>

        <input
          type="text"
          placeholder="Новые теги через запятую (например: api, v3.1)..."
          value={todo.customTagsInput}
          onInput={(e: Event) => {
            todo.customTagsInput.value = (e.target as HTMLInputElement).value
          }}
          onKeydown={(e: KeyboardEvent) => {
            if (e.key === 'Enter') todo.addTask()
          }}
        />
      </div>

      {/* Поиск по задачам */}
      <div class="input-row" style={{ marginTop: '14px' }}>
        <input
          type="text"
          placeholder="🔍 Поиск по названию или тегу..."
          value={todo.searchQuery}
          onInput={(e: Event) => {
            todo.searchQuery.value = (e.target as HTMLInputElement).value
          }}
        />
        <Show when={() => todo.searchQuery.value.length > 0}>
          <button
            type="button"
            class="secondary"
            onClick={() => {
              todo.searchQuery.value = ''
            }}
          >
            Очистить
          </button>
        </Show>
      </div>

      {/* Фильтр по тегам */}
      <div class="chips-row" style={{ marginTop: '12px' }}>
        <span style={{ color: '#8b949e' }}>Фильтр:</span>
        <button
          type="button"
          class={() => `chip ${todo.filterTag.value === 'ALL' ? 'selected' : ''}`}
          onClick={() => {
            todo.filterTag.value = 'ALL'
          }}
        >
          Все
        </button>
        <For each={todo.availableTags} keyFn={(tag) => tag}>
          {(tag) => (
            <button
              type="button"
              class={() => `chip ${todo.filterTag.value === tag ? 'selected' : ''}`}
              onClick={() => {
                todo.filterTag.value = tag
              }}
            >
              #{tag}
            </button>
          )}
        </For>
      </div>

      {/* Список задач */}
      <Show
        when={() => todo.filteredItems.value.length > 0}
        fallback={
          <p style={{ color: '#8b949e', marginTop: '16px' }}>Нет задач по выбранному фильтру</p>
        }
      >
        <ul>
          <For each={todo.filteredItems} keyFn={(item) => item.id}>
            {(item) => {
              const isDone = () =>
                Boolean(todo.items.value.find((t) => t.id === item.id)?.done)

              return (
                <li>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <input
                      type="checkbox"
                      style={{ width: '16px', height: '16px', marginTop: '3px', cursor: 'pointer' }}
                      checked={isDone}
                      onChange={() => todo.toggleTask(item.id)}
                    />
                    <div class="task-main">
                      <span class={() => (isDone() ? 'done' : '')}>
                        <Link to={`/task/${item.id}`} class="task-link">
                          {item.title}
                        </Link>
                      </span>
                      <Show when={() => item.tags.length > 0}>
                        <div class="chips-row">
                          {item.tags.map((t) => (
                            <span class="tag-pill">#{t}</span>
                          ))}
                        </div>
                      </Show>
                    </div>
                  </div>
                  <button
                    type="button"
                    class="danger"
                    onClick={() => todo.removeTask(item.id)}
                  >
                    ✕
                  </button>
                </li>
              )
            }}
          </For>
        </ul>
      </Show>
    </div>
  )
}
