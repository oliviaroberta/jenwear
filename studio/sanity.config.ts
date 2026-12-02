import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {getStudioProject} from './env'

const singletonTypes = new Set(['siteSettings', 'homePage'])

const {projectId, dataset} = getStudioProject()

export default defineConfig({
  name: 'default',
  title: 'Jenwear',

  projectId,
  dataset,

  plugins: [structureTool({structure}), visionTool()],

  document: {
    newDocumentOptions: (prev, {creationContext}) => {
      if (creationContext.type === 'global') {
        return prev.filter((templateItem) => !singletonTypes.has(templateItem.templateId))
      }

      return prev
    },
    actions: (prev, context) => {
      if (singletonTypes.has(context.schemaType)) {
        return prev.filter(({action}) => action !== 'duplicate' && action !== 'delete')
      }

      return prev
    },
  },

  schema: {
    types: schemaTypes,
  },
})
