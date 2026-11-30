import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './style.css'
import './components.css'
import HomePage from './components/HomePage.vue'
import PromptLibrary from './components/PromptLibrary.vue'
import PromptMeta from './components/PromptMeta.vue'
import TagCloud from './components/TagCloud.vue'
import SearchButton from './components/SearchButton.vue'
import SearchDialog from './components/SearchDialog.vue'
import PreviewFrame from './components/PreviewFrame.vue'
import PromptLangSwitch from './components/PromptLangSwitch.vue'
import { bindCopyButtons } from './copy'

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(SearchButton),
      'layout-bottom': () => h(SearchDialog)
    }),
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
    app.component('PromptLibrary', PromptLibrary)
    app.component('PromptMeta', PromptMeta)
    app.component('TagCloud', TagCloud)
    app.component('PromptPreview', PreviewFrame)
    app.component('PromptLangSwitch', PromptLangSwitch)

    if (typeof window !== 'undefined') {
      bindCopyButtons()
    }
  }
} satisfies Theme
