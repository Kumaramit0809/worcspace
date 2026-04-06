import { useState } from 'react'
import { useKnowledgeBase } from '../hooks/useKnowledgeBase'
import KnowledgeBaseGrid from '../components/knowledgebase/KnowledgeBaseGrid'
import CreateKnowledgeBaseModal from '../components/knowledgebase/CreateKnowledgeBaseModal'
import Button from '../components/ui/Button'
import { PlusIcon } from '../components/ui/Icons'

export default function KnowledgeBasePage() {
  const { items, addItem, deleteItem } = useKnowledgeBase()
  const [modalOpen, setModalOpen] = useState(false)

  const handleCreate = (formData) => {
    addItem(formData)   
  }

  return (
    <>
      {/* â”€â”€ Page container â”€â”€ */}
      <div className="flex flex-col h-full px-6 py-6">

        {/* â”€â”€ Page Header â”€â”€ */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <h1 className="text-xl font-bold text-navy tracking-tight">Knowledge Base</h1>

          <Button
            variant="primary"
            size="md"
            icon={<PlusIcon className="w-3.5 h-3.5" />}
            onClick={() => setModalOpen(true)}
            aria-label="Create new knowledge base"
          >
            Create New
          </Button>
        </div>

        {/* â”€â”€ Grid â”€â”€ */}
        <KnowledgeBaseGrid items={items} onDelete={deleteItem} />
      </div>

      {/* â”€â”€ Modal (right drawer) â”€â”€ */}
      <CreateKnowledgeBaseModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreate}
      />
    </>
  )
}
