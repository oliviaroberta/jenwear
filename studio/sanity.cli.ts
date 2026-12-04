import {defineCliConfig} from 'sanity/cli'
import {getStudioProject} from './env'

const {projectId, dataset} = getStudioProject()

export default defineCliConfig({
  api: {
    projectId,
    dataset,
  },
  deployment: {

    appId: 'huy88u5py4mwq319pdq3o7t4',
    autoUpdates: true,
  },
})
