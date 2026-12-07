import { fileURLToPath } from 'node:url'

import stylelint from 'stylelint'

import { Linter } from '@Types/lint'
import { colourLog } from '@Utils/colour-log'

const resolveConfigFile = async (cssFilePath?: string): Promise<string | undefined> => {
  try {
    // Custom config
    if (cssFilePath) {
      const customConfig = await stylelint.resolveConfig(cssFilePath)
      if (customConfig) {
        colourLog.configDebug(`Using custom ${Linter.Stylelint} config:`, customConfig)
        return undefined // Stylelint will auto-discover it
      }
    }
  } catch (error) {
    if (!(error instanceof Error && error.name === 'ConfigurationError')) {
      colourLog.error(`An error occurred while loading the ${Linter.Stylelint} config`, error)
      process.exit(1)
    }
  }

  // Default config
  const defaultConfigPath = fileURLToPath(new URL('./stylelint.config.cjs', import.meta.url))
  colourLog.configDebug(`Using default ${Linter.Stylelint} config:`, defaultConfigPath)
  return defaultConfigPath
}

export {
  resolveConfigFile,
}
