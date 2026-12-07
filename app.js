import { log } from '@zos/utils'

const logger = log.getLogger('equal-love-app')

App({
  globalData: {},
  onCreate() {
    logger.log('=LOVE app onCreate')
  },
  onDestroy() {
    logger.log('=LOVE app onDestroy')
  },
})
