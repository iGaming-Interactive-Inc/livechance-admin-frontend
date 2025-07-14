import { useState } from 'react'

const useSortOrder = ({ currentPageRows, handleRowsOrderChange, handleApplyChanges }) => {
  const [isOrderChanged, setIsOrderChanged] = useState(false)

  const reorder = (subCategories, startIndex, endIndex) => {
    if (!isOrderChanged) {
      setIsOrderChanged(true)
    }
    const result = Array.from(subCategories)
    const [removed] = result.splice(startIndex, 1)
    result.splice(endIndex, 0, removed)

    return result
  }

  const onDragEnd = (result) => {
    if (!result.destination) {
      return
    }

    if (result.destination.index === result.source.index) {
      return
    }

    const rows = reorder(
      currentPageRows,
      result.source.index,
      result.destination.index
    )
    handleRowsOrderChange(rows)
  }

  const handleSave = () => {
    const updatedOrder = currentPageRows.map((list) => list.id)
    handleApplyChanges(updatedOrder)
    setIsOrderChanged(false)
  }

  return {
    onDragEnd,
    handleSave,
    isOrderChanged
  }
}

export default useSortOrder
