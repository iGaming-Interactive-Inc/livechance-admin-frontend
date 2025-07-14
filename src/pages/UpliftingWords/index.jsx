
import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useUpliftingWordsController } from './controller/useUpliftingWordsController'
import CustomDialog from 'components/ui-kit/Dialog/index'
import EditUpliftingWord from './components/EditUpliftingWord/index'

const UpliftingWords = () => {
  const {
    t,
    loading,
    tableColumns,
    currentPageRows,
    openDialog,
    handleDialogClose,
    updateStatusHandler,
    selectedWord,
    showEditWordDetailDialog,
    closeEditWordDetailDialog
  } = useUpliftingWordsController()

  return (
    <>
      <PageHeader titleText='Uplifting Words' />

      <Card elevation={0}>
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
          />
        </div>
      </Card>

      <CustomDialog
        dialogOpen={openDialog.show}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={updateStatusHandler}
        title={openDialog.title}
        subContent={openDialog.message}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('update')}
      />

      {selectedWord &&
        <EditUpliftingWord
          t={t}
          selectedWord={selectedWord}
          showEditWordDetailDialog={showEditWordDetailDialog}
          closeEditWordDetailDialog={closeEditWordDetailDialog}
        />}
    </>
  )
}

export default UpliftingWords
