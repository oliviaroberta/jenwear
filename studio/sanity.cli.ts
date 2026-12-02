import {defineCliConfig} from 'sanity/cli'
import {getStudioProject} from './env'

const {projectId, dataset} = getStudioProject()

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     *
     * No appId is set here. Run `npx sanity deploy` once for Jenwear and the CLI will create a new studio app.
     */
    autoUpdates: true,
  },
})
