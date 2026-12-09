import './styles.css'
import { ReactiveEngine } from '@pravosleva/reactive-engine'
import { mount } from '@pravosleva/reactive-engine/dom'
import { createRouter } from '@pravosleva/reactive-engine/router'
import { App } from './App'
import { TasksPage } from './pages/TasksPage'
import { TaskDetailsPage } from './pages/TaskDetailsPage'
import { AboutPage } from './pages/AboutPage'

const engine = new ReactiveEngine()

createRouter({
  engine,
  mode: 'hash',
  routes: [
    { path: '/', component: TasksPage },
    { path: '/task/:id', component: TaskDetailsPage },
    { path: '/about', component: AboutPage },
  ],
})

const root = document.getElementById('app')
if (root) {
  mount(root, App, engine)
}
