import {defineConfig} from '@sanity/pkg-utils'

export default defineConfig({
  dist: 'dist',
  tsconfig: 'tsconfig.json',
  tsdoc: {
    rules: {
      'ae-missing-release-tag': 'off',
    },
  },
})
