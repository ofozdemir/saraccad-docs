import DefaultTheme from 'vitepress/theme'
import VideoTutorial from './VideoTutorial.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('VideoTutorial', VideoTutorial)
  },
}
