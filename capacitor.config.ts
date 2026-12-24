import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.sollin.music.android',
  appName: 'Sollin Music',
  webDir: 'dist',
  android: {
    allowMixedContent: true,
    backgroundColor: '#090d1a',
  },
}

export default config
