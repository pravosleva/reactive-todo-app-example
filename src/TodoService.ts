import { BaseREServiceEnhanced } from '@pravosleva/reactive-engine'
import { useRouter } from '@pravosleva/reactive-engine/router'
import type { TodoItem } from './types'

const STORAGE_ITEMS_KEY = 're_todo_items_v1'
const STORAGE_SYNC_KEY = 're_todo_sync_v1'

const DEFAULT_TASKS: TodoItem[] = [
  { id: '1', title: 'Попробовать Zero-VDOM рендеринг (/dom)', done: true, tags: ['dom', 'jsx'] },
  { id: '2', title: 'Проверить роутинг на сигналах (/router)', done: false, tags: ['router'] },
]

export class TodoService extends BaseREServiceEnhanced {
  public readonly draft = this.engine.signal('')
  public readonly customTagsInput = this.engine.signal('')
  public readonly selectedDraftTags = this.engine.signal<Set<string>>(new Set())
  public readonly errorMsg = this.engine.signal('')
  public readonly filterTag = this.engine.signal('ALL')
  public readonly searchQuery = this.engine.signal('')

  public readonly syncEnabled = this.engine.signal(
    localStorage.getItem(STORAGE_SYNC_KEY) !== 'false'
  )

  public readonly items = this.engine.signal<TodoItem[]>(this.loadInitialItems())

  public readonly availableTags = this.engine.computed<string[]>(() => {
    const set = new Set(['dom', 'router', 'urgent'])
    for (const item of this.items.value) {
      for (const tag of item.tags) {
        set.add(tag)
      }
    }
    return Array.from(set)
  })

  public readonly filteredItems = this.engine.computed<TodoItem[]>(() => {
    const tag = this.filterTag.value
    const q = this.searchQuery.value.trim().toLowerCase()
    let list = this.items.value

    if (tag !== 'ALL') {
      list = list.filter((t) => t.tags.includes(tag))
    }
    if (q) {
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.tags.some((tg) => tg.toLowerCase().includes(q))
      )
    }
    return list
  })

  public readonly currentTask = this.engine.computed<TodoItem | undefined>(() => {
    const router = useRouter()
    return this.items.value.find((t) => t.id === router.params.value.id)
  })

  public readonly stats = this.engine.computed<string>(() => {
    const list = this.items.value
    const doneCount = list.filter((t) => t.done).length
    return `${doneCount} / ${list.length} готово`
  })

  public onInit(): void {
    this.engine.effect(() => {
      const isSync = this.syncEnabled.value
      const currentItems = this.items.value
      localStorage.setItem(STORAGE_SYNC_KEY, String(isSync))
      if (isSync) {
        localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(currentItems))
      }
    })
  }

  private loadInitialItems(): TodoItem[] {
    if (localStorage.getItem(STORAGE_SYNC_KEY) === 'false') {
      return DEFAULT_TASKS
    }
    try {
      const raw = localStorage.getItem(STORAGE_ITEMS_KEY)
      if (!raw) return DEFAULT_TASKS
      const parsed = JSON.parse(raw)
      return Array.isArray(parsed) ? parsed : DEFAULT_TASKS
    } catch {
      return DEFAULT_TASKS
    }
  }

  public onDraftInput = (val: string): void => {
    this.draft.value = val
    if (this.errorMsg.value && val.trim().length > 0) {
      this.errorMsg.value = ''
    }
  }

  public toggleDraftTag = (tag: string): void => {
    const next = new Set(this.selectedDraftTags.value)
    if (next.has(tag)) next.delete(tag)
    else next.add(tag)
    this.selectedDraftTags.value = next
  }

  public toggleSync = (): void => {
    const next = !this.syncEnabled.value
    this.syncEnabled.value = next
    if (!next) {
      localStorage.removeItem(STORAGE_ITEMS_KEY)
    }
  }

  public addTask = (): void => {
    const text = this.draft.value.trim()
    if (!text) {
      this.errorMsg.value = 'Введите описание задачи перед добавлением'
      return
    }

    const tagSet = new Set(this.selectedDraftTags.value)
    const extraTags = this.customTagsInput.value
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean)
    for (const t of extraTags) tagSet.add(t)

    this.engine.batch(() => {
      this.items.value = [
        ...this.items.value,
        {
          id: String(Date.now()),
          title: text,
          done: false,
          tags: Array.from(tagSet),
        },
      ]
      this.draft.value = ''
      this.customTagsInput.value = ''
      this.selectedDraftTags.value = new Set()
      this.errorMsg.value = ''
    })
  }

  public toggleTask = (id: string): void => {
    this.items.value = this.items.value.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    )
  }

  public removeTask = (id: string): void => {
    this.items.value = this.items.value.filter((t) => t.id !== id)
  }
}
