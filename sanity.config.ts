import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { assist } from '@sanity/assist'
import { PUBLIC_SANITY_PROJECT_ID, PUBLIC_SANITY_DATASET } from 'astro:env/client';

import { schemaTypes } from './src/sanity/schema'

export default defineConfig({
  name: 'CTL-limousine-tourism',
  title: 'CTL Limousine & Tourism',
  projectId: PUBLIC_SANITY_PROJECT_ID,
  dataset: PUBLIC_SANITY_DATASET,
  plugins: [structureTool(), assist()],
  schema: {
    types: schemaTypes,
  },
})
