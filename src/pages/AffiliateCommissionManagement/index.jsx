import { Card } from '@mui/material'
import CustomTable from 'components/ui-kit/Table/index'
import PageHeader from 'components/molecules/PageHeader/index'
import { useAffiliateCommissionManagementController } from './controller/useAffiliateManagementController'
import CustomDialog from 'components/ui-kit/Dialog/index'
import CustomTextField from 'components/ui-kit/TextField/index'
import FilterSection from 'components/molecules/FilterSection/index'

const AffiliateCommissionManagement = () => {
  const {
    t,
    loading,
    affiliateCommissions,
    tableColumns,
    currentPageRows,
    rowsPerPage,
    currentPage,
    pageChangeHandler,
    handleRowChange,
    showDialog,
    handleDialogClose,
    deleteAffiliateHandler,
    filters,
    handleFilters,
    onSearchHandler,
    onResetFilterHandler
  } = useAffiliateCommissionManagementController()

  return (
    <>
      <PageHeader
        titleText='Commission settlement'
      />
      <Card elevation={0}>
        <FilterSection
          onSearchHandler={onSearchHandler}
          onResetFilterHandler={onResetFilterHandler}
          AllfilterFields={(
            <>
              <CustomTextField
                value={filters.affiliateCode}
                onChange={e => handleFilters('affiliateCode', e.target.value)}
                label={t('searchByAffiliate')}
                labeltype='filter'
                size='small'
              />
            </>
          )}
        />
        <div style={{
          display: 'flex',
          alignItems: 'center',
          columnGap: '10px',
          margin: '10px 15px'
        }}
        >
          {/* <CustomTextField
            label={t('affiliateCode')}
            placeholder={t('enterAffiliateCode')}
            variant='outlined'
            fullWidth
            id='affiliateCode'
            name='affiliateCode'
            value={values.affiliateCode}
            onChange={handleChange}
            error={errors.affiliateCode}
            helperText={errors.affiliateCode}
            enablevalidation={Boolean(values.affiliateCode || errors.affiliateCode)}
          />

          <CustomButton
            variant='contained'
            disabled={buttonLoading || !values.affiliateCode || Object.keys(errors).length > 0}
            color='success'
            size='small'
            sx={{
              height: '45px',
              background: (theme) => theme.colors.shamrockGreen
            }}
            onClick={handleSubmit}
          >
            {
              buttonLoading
                ? <AppLoader variant={LOADER_TYPE.PULSE} size={5} />
                : <CustomTypography sx={{ color: 'white', padding: '4px' }} value={t('search')} />
            }
          </CustomButton> */}
        </div>
        <div style={{ margin: '0 15px 10px' }}>
          <CustomTable
            keyname='id'
            loading={loading}
            rows={currentPageRows}
            header={tableColumns}
            type='static'
            currentPage={currentPage + 1}
            totalPage={affiliateCommissions && Math.ceil(Number(affiliateCommissions.count || 0) / rowsPerPage)}
            onPageChange={pageChangeHandler}
            rowsPerPage={rowsPerPage}
            onRowPerPageChange={handleRowChange}
          />
        </div>
      </Card>
      <CustomDialog
        dialogOpen={showDialog}
        handleDialogClose={handleDialogClose}
        handleAgreeConfirm={deleteAffiliateHandler}
        title={t('deleteAffiliate')}
        subContent={t('areYouSureYouWantToDeleteAffiliate')}
        buttonFirstString={t('cancel')}
        buttonSecondString={t('delete')}
      />
    </>
  )
}

export default AffiliateCommissionManagement
