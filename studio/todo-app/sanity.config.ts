import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Todo App',

  projectId: 'vv0cquju',
  dataset: 'todo_app',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
