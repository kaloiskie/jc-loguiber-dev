import { Flows } from '@/features/flows'
import { PageMeta } from '@/shared/PageMeta'

function FlowsPage() {
  return (
    <>
      <PageMeta
        title="System architecture — Jhon Carlo Loguiber"
        description="Public project diagrams showing how system components connect and move information."
        path="/flows"
      />
      <Flows />
    </>
  )
}

export { FlowsPage }
