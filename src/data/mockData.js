// localStorage key 
export const STORAGE_KEY = 'worcspace_knowledge_bases'

// Seed data shown on first visit (when localStorage is empty) 
export const SEED_DATA = [
  {
    id: 'kb-1',
    title: 'Product Documentation',
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    vectorStore: 'qdrant',
    embeddingModel: 'text-embedding-ada-002',
    createdOn: '14/07/2025',
  },
  {
    id: 'kb-2',
    title: 'Customer Support FAQs',
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    vectorStore: 'pinecone',
    embeddingModel: 'text-embedding-3-small',
    createdOn: '14/07/2025',
  },
  {
    id: 'kb-3',
    title: 'Internal Policies',
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    vectorStore: 'weaviate',
    embeddingModel: 'text-embedding-ada-002',
    createdOn: '14/07/2025',
  },
  {
    id: 'kb-4',
    title: 'Engineering Handbook',
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    vectorStore: 'chroma',
    embeddingModel: 'text-embedding-3-large',
    createdOn: '14/07/2025',
  },
  {
    id: 'kb-5',
    title: 'Sales Playbook',
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    vectorStore: 'milvus',
    embeddingModel: 'embed-english-v3.0',
    createdOn: '14/07/2025',
  },
  {
    id: 'kb-6',
    title: 'Onboarding Guide',
    description:
      "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
    vectorStore: 'qdrant',
    embeddingModel: 'text-embedding-3-small',
    createdOn: '14/07/2025',
  },
]

// Dropdown option arrays (unchanged) 
export const vectorStoreOptions = [
  { value: 'qdrant',    label: 'Qdrant' },
  { value: 'pinecone',  label: 'Pinecone' },
  { value: 'weaviate',  label: 'Weaviate' },
  { value: 'chroma',    label: 'Chroma' },
  { value: 'milvus',    label: 'Milvus' },
]

export const embeddingModelOptions = [
  { value: 'text-embedding-ada-002', label: 'text-embedding-ada-002' },
  { value: 'text-embedding-3-small', label: 'text-embedding-3-small' },
  { value: 'text-embedding-3-large', label: 'text-embedding-3-large' },
  { value: 'embed-english-v3.0',     label: 'embed-english-v3.0' },
]
