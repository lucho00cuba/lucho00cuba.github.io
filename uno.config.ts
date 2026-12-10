import type { Theme } from 'unocss/preset-uno'
import { presetWind3, type PresetOrFactoryAwaitable } from 'unocss'
import presetTheme from 'unocss-preset-theme'
import { defineConfig } from 'unocss'

export const lightTheme = {
  colors: {
    global: '#f7f9fc',
    normal: '#ffffff',
    textPrim: '#242c38',
    textDesc: '#596675',
    linePrim: '#dce2e9',
    gradientBlue: {
      left: '#245e9e',
      middle: '#245e9e',
      right: '#245e9e',
    },
    mask: 'rgba(255, 255, 255, 0.6)'
  },
} satisfies Theme

export const darkTheme = {
  colors: {
    global: '#151a21',
    normal: '#1d242e',
    textPrim: '#e1e7ef',
    textDesc: '#aebaca',
    linePrim: '#384452',
    gradientBlue: {
      left: '#a7c8f2',
      middle: '#a7c8f2',
      right: '#a7c8f2',
    },
    mask: 'rgba(0, 0, 0, 0.6)'
  }
} satisfies Theme

export default defineConfig({
  theme: {
    ...lightTheme,
    animation: {
      keyframes: {
        'move-up': `{0% {transform:translateY(40px);opacity:0} 100% {transform: translateY(0);opacity:1}}`,
        'move-up-sm': `{0% {transform:translateY(20px);opacity:0} 100% {transform: translateY(0);opacity:1}}`,
      },
      durations: {
        'move-up': `0.3s`,
        'move-up-sm': `0.2s`,
      },
    },
  },
  presets: [
    presetWind3(),
    presetTheme<Theme>({ theme: { dark: darkTheme} }) as PresetOrFactoryAwaitable<Theme>
  ],
  shortcuts: {
    'full': 'w-full h-full',
    'card': 'bg-normal rounded-xl border border-solid border-linePrim',
    'btn-sm': 'inline-block text-xs lh-[1.2] p0.8 px3 bg-#eee hover:bg-gray-2 active:bg-gray-3 dark:bg-#303136 dark:hover:bg-dark-1 dark:active:bg-dark-2 rounded-full',
    'btn-num' : 'bg-normal px.5em min-w2em h2em inline-flex justify-center items-center rounded-md shadow-md',
  },
})
