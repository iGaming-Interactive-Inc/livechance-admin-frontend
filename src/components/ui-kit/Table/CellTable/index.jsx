import PropTypes from 'prop-types'
import moment from 'moment'
import CircleIcon from '@mui/icons-material/Circle'
import { Tooltip } from '@mui/material'
import CustomTypography from 'components/ui-kit/Typography'
import CustomSwitch from 'components/ui-kit/Switch'
import { StatusContainer } from '../styles'
import CustomButton from 'components/ui-kit/Button'
import { ACTION_TYPE, TABLE_CELL_TYPE } from 'utils/constants'
import ModeEditIcon from '@mui/icons-material/ModeEdit'
import DeleteIcon from '@mui/icons-material/Delete'
import CloseIcon from '@mui/icons-material/Close'
import CheckIcon from '@mui/icons-material/Check'
import UploadIcon from '@mui/icons-material/Upload'
import { getTranslation } from 'helpers/index'
import RemoveRedEyeRoundedIcon from '@mui/icons-material/RemoveRedEyeRounded'
import ScheduleSendIcon from '@mui/icons-material/ScheduleSend'
import AddCardIcon from '@mui/icons-material/AddCard'
import StopIcon from '@mui/icons-material/Stop'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import { DISABLE_ACTION_CELL, ROLE_NAMES } from 'utils/constants/index'
import { get } from 'lodash'

const CellType = ({ column, row }) => {
  let cellData
  const activeKey = column.activeKey || 'active'
  const actionIconStyles = {
    cursor: 'pointer',
    padding: '5px',
    width: '35px',
    height: '35px',
    fill: 'white',
    borderRadius: '8px'
  }

  if (TABLE_CELL_TYPE.nestedValue === column.type) {
    let columnValue = null
    const value = column.value.split('.')
    for (let i = 0; i < value.length; i++) {
      if (i === 0) {
        columnValue = `${value[i]}.`
      } else if (i > 0 && i < value.length - 1) {
        columnValue = columnValue + `${value[i]}.`
      } else {
        columnValue = columnValue + `${value[i]}`
      }
    }
    cellData = get(row, columnValue)

    return cellData
      ? (
        <CustomTypography value={cellData} />
      )
      : (
        <CustomTypography value='-' />
      )
  } else {
    cellData = row[column.value] || (column.parent ? row[column.parent][column.value] : '')
  }

  switch (column.type) {
    case TABLE_CELL_TYPE.status:
      return (
        <StatusContainer key={column.id}>
          <CircleIcon
            sx={{
              fontSize: 13
            }}
            size='small'
            color={cellData ? 'success' : 'error'}
          />
          <CustomTypography
            align='left'
            sx={{ fontSize: 16, width: '75px' }}
            value={
              cellData
                ? column.trueLabel
                  ? column.trueLabel
                  : 'Active'
                : column.falseLabel
                  ? column.falseLabel
                  : 'Inactive'
            }
          />
        </StatusContainer>
      )
    case TABLE_CELL_TYPE.whitelisted:
      return (
        <StatusContainer key={column.id}>
          <CircleIcon
            sx={{
              fontSize: 13
            }}
            size='small'
            color={cellData ? 'success' : 'error'}
          />
          <CustomTypography
            align='left'
            sx={{ fontSize: 16, width: '75px' }}
            value={
              cellData
                ? column.trueLabel
                  ? column.trueLabel
                  : 'true'
                : column.falseLabel
                  ? column.falseLabel
                  : 'false'
            }
          />
        </StatusContainer>
      )
    case TABLE_CELL_TYPE.enableDisable:
      return (
        <StatusContainer key={column.id}>
          <CircleIcon
            sx={{
              fontSize: 13
            }}
            size='small'
            color={cellData ? 'success' : 'error'}
          />
          <CustomTypography
            align='left'
            sx={{ fontSize: 16, width: '75px' }}
            value={
              cellData
                ? column.trueLabel
                  ? column.trueLabel
                  : 'Enabled'
                : column.falseLabel
                  ? column.falseLabel
                  : 'Disabled'
            }
          />
        </StatusContainer>
      )
    case TABLE_CELL_TYPE.switch:
      return (
        <div>
          <CustomSwitch
            id='status'
            label={getTranslation(cellData ? 'unblocked' : 'blocked')}
            labelPlacement='start'
            name='status'
            size='medium'
            checked={cellData}
            onChange={() => column.switchHandler(row)}
          />
        </div>
      )
    case TABLE_CELL_TYPE.button:
      const resolvedButtonText = typeof column.buttonText === 'function'
        ? column.buttonText(row)
        : column.buttonText
      const resolvedDisabled = typeof column.disabled === 'function'
        ? column.disabled(row)
        : column.disabled
      return (
        <div>
          <CustomButton
            size='small'
            id={column.buttonId}
            onClick={() => column.onClick(row)}
            disabled={resolvedDisabled}
          >
            {resolvedButtonText}
          </CustomButton>
        </div>
      )
    case TABLE_CELL_TYPE.settleButton:
      return (
        <div>
          <CustomButton
            size='small'
            id={column.buttonId}
            onClick={() => column.onClick(row)}
            disabled={row.status === 'completed'}
          >
            {column.buttonText}
          </CustomButton>
        </div>
      )
    case TABLE_CELL_TYPE.uploadIconButton:
      return (
        <UploadIcon
          sx={{ cursor: 'pointer' }}
          onClick={() => column.onClick(row, ACTION_TYPE.update)}
        />
      )
    case TABLE_CELL_TYPE.date:
      return cellData
        ? (
          <CustomTypography
            value={moment(cellData)
              .local()
              .format(column.format || 'MMM Do YYYY , HH:mm')}
          />
        )
        : (
          <CustomTypography value='-' />
        )

    case TABLE_CELL_TYPE.text:
      return <CustomTypography value={cellData} />

    case TABLE_CELL_TYPE.longText:
      return (
        <div>
          <CustomTypography
            align='left'
            sx={{ fontSize: 16, textAlign: 'left !important', whiteSpace: 'normal !important' }}
            value={cellData}
          />
        </div>
      )

    case TABLE_CELL_TYPE.object:
      return <CustomTypography value={cellData[column.key]} />

    case TABLE_CELL_TYPE.array:
      return <CustomTypography value={cellData ? cellData?.join(', ') : '-'} />

    case TABLE_CELL_TYPE.nestedObjectWallet:
      return <CustomTypography value={cellData?.[column.key]?.[column.subKey] || row[column.value2]?.[column.key]?.[column.subKey]} />

    case TABLE_CELL_TYPE.color:
      return (
        <>
          <div
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              border: '1px solid black',
              background: cellData
            }}
          />
        </>
      )

    case TABLE_CELL_TYPE.link:
      return (
        <a href={cellData} target='_blank' rel='noreferrer'>
          {cellData}
        </a>
      )

    case TABLE_CELL_TYPE.number:
      return <CustomTypography value={Number(cellData).toFixed(2)} />

    case TABLE_CELL_TYPE.amount:
      return <CustomTypography value={Number(cellData).toFixed(6)} />

    case TABLE_CELL_TYPE.crashMultiplier:
      return <CustomTypography value={`${Number(cellData).toFixed(2)} X`} />

    case TABLE_CELL_TYPE.integer:
      return <CustomTypography value={Number(cellData)} />

    case TABLE_CELL_TYPE.updateIconButton:
      return (
        <ModeEditIcon
          sx={{ cursor: 'pointer' }}
          onClick={() => column.onClick(row)}
        />
      )

    case TABLE_CELL_TYPE.updateTextClickable:
      return (
        <span
          style={{ cursor: 'pointer', textDecoration: 'underline' }}
          onClick={() => column.onClick(row)}
        >
          {String(cellData ?? '-')}
        </span>
      )

    case TABLE_CELL_TYPE.crmTemplateAction:
      return (
        <div style={{ display: 'flex', columnGap: '10px' }}>
          <ModeEditIcon
            sx={{ cursor: 'pointer' }}
            onClick={() => column.onEditClick(row)}
          />
          <ScheduleSendIcon
            sx={{ cursor: 'pointer' }}
            onClick={() => column.onScheduleClick(row)}
          />
        </div>
      )

    case TABLE_CELL_TYPE.image:
      return (
        <a href={cellData} download>
          <img alt='not found' width='75px' height='55px' src={cellData} />
        </a>
      )

    case TABLE_CELL_TYPE.deleteEditAndEnableDisableButton:
      return (
        <div style={{ display: 'flex', columnGap: '10px', justifyContent: 'center' }}>
          <ModeEditIcon
            sx={{
              ...actionIconStyles,
              background: (theme) => theme.colors.shamrockGreen
            }}
            onClick={() => column.onClick(row, ACTION_TYPE.update)}
          />
          {row[activeKey]
            ? (
              <CloseIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.darkRed
                }}
                onClick={() => column.onClick(row, ACTION_TYPE.delete)}
              />
            )
            : (
              <CheckIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.shamrockGreen
                }}
                onClick={() => column.onClick(row, ACTION_TYPE.delete)}
              />
            )}
          <DeleteIcon
            sx={{
              ...actionIconStyles,
              background: (theme) => theme.colors.darkRed
            }}
            onClick={() => column.onClick(row, ACTION_TYPE.hardDelete)}
          />
        </div>
      )

    case TABLE_CELL_TYPE.deleteAndEnableDisableButton:
      return (
        <div style={{ display: 'flex', columnGap: '10px', justifyContent: 'center' }}>
          {row[activeKey]
            ? (
              <CloseIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.darkRed
                }}
                onClick={() => column.onClick(row, ACTION_TYPE.delete)}
              />
            )
            : (
              <CheckIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.shamrockGreen
                }}
                onClick={() => column.onClick(row, ACTION_TYPE.delete)}
              />
            )}
          <DeleteIcon
            sx={{
              ...actionIconStyles,
              background: (theme) => theme.colors.darkRed
            }}
            onClick={() => column.onClick(row, ACTION_TYPE.hardDelete)}
          />
        </div>
      )

    case TABLE_CELL_TYPE.deleteIconButton:
      return (
        <DeleteIcon
          sx={{ cursor: 'pointer' }}
          onClick={() => column.onClick(row)}
        />
      )
    case TABLE_CELL_TYPE.addCountryButton:
      return (
        <button
          sx={{ cursor: 'pointer' }}
          onClick={() => column.onClick(row)}
        >Add Country
        </button>
      )

    case TABLE_CELL_TYPE.withdrawRequestAction:
      return (
        cellData === 'pending' && (
          <div style={{ display: 'flex', columnGap: '10px' }}>
            <Tooltip title='Approve withdraw' placement='left'>
              <CheckIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.shamrockGreen
                }}
                onClick={() => column.onClick(row.id, 'approve')}
              />
            </Tooltip>
            <Tooltip title='Reject withdraw' placement='left'>
              <CloseIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.darkRed
                }}
                onClick={() => column.onClick(row.id, 'reject')}
              />
            </Tooltip>
          </div>
        )
      )

    case TABLE_CELL_TYPE.breezePayoutAction:
      return (
        cellData === 'pending' && (
          <div style={{ display: 'flex', columnGap: '10px' }}>
            <Tooltip title='Release payout' placement='left'>
              <CheckIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.shamrockGreen
                }}
                onClick={() => column.onClick(row.paymentGatewayTxnId, 'release')}
              />
            </Tooltip>
            <Tooltip title='Decline payout' placement='left'>
              <CloseIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.darkRed
                }}
                onClick={() => column.onClick(row.paymentGatewayTxnId, 'decline')}
              />
            </Tooltip>
          </div>
        )
      )

    case TABLE_CELL_TYPE.editAndDisableCell:
      return (
        <div style={{ display: 'flex', columnGap: '10px', justifyContent: 'center' }}>
          <ModeEditIcon
            sx={{
              ...actionIconStyles,
              background: (theme) => theme.colors.shamrockGreen
            }}
            onClick={() => column.onClick(row, ACTION_TYPE.update)}
          />
          {row[activeKey]
            ? (
              <CloseIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.darkRed
                }}
                onClick={() => column.onClick(row, ACTION_TYPE.delete)}
              />
            )
            : (
              <CheckIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.shamrockGreen
                }}
                onClick={() => column.onClick(row, ACTION_TYPE.delete)}
              />
            )}
        </div>
      )

    case TABLE_CELL_TYPE.actionEnableDisableCell:
      return (
        <div style={{ display: 'flex', columnGap: '10px', justifyContent: 'center' }}>
          {row[activeKey]
            ? (
              <CloseIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.darkRed
                }}
                onClick={() => column.onClick(row, ACTION_TYPE.delete)}
              />
            )
            : (
              <CheckIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.shamrockGreen
                }}
                onClick={() => column.onClick(row, ACTION_TYPE.delete)}
              />
            )}
        </div>
      )

    case TABLE_CELL_TYPE.actionCell:
      return (
        <div
          style={{
            display: 'flex',
            columnGap: '10px',
            justifyContent: 'center'
          }}
        >
          <ModeEditIcon
            sx={{
              ...actionIconStyles,
              background: (theme) => theme.colors.shamrockGreen
            }}
            onClick={() => column.onClick(row, ACTION_TYPE.update)}
          />
          <RemoveRedEyeRoundedIcon
            sx={{
              ...actionIconStyles,
              background: (theme) => theme.colors.shamrockGreen
            }}
            onClick={() => column.onClick(row, ACTION_TYPE.view)}
          />
          {column?.disable?.includes(DISABLE_ACTION_CELL.check) ||
            (row.id === '1' &&
              row?.role?.name === ROLE_NAMES.superAdministrator)
            ? null
            : row[
              activeKey
            ]
              ? (
                <CloseIcon
                  sx={{
                    ...actionIconStyles,
                    background: (theme) => theme.colors.darkRed
                  }}
                  onClick={() => column.onClick(row, ACTION_TYPE.delete)}
                />
              )
              : (
                <CheckIcon
                  sx={{
                    ...actionIconStyles,
                    background: (theme) => theme.colors.shamrockGreen
                  }}
                  onClick={() => column.onClick(row, ACTION_TYPE.delete)}
                />
              )}
          {column.showDeposit &&
            <AddCardIcon
              sx={{
                ...actionIconStyles,
                background: (theme) => theme.colors.shamrockGreen
              }}
              onClick={() => column.onClick(row, ACTION_TYPE.deposit)}
            />}
        </div>
      )

    case TABLE_CELL_TYPE.stopPlayAndDeleteButton:
      return (
        <div style={{ display: 'flex', columnGap: '10px', justifyContent: 'center' }}>
          {row[activeKey]
            ? (
              <StopIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.darkRed
                }}
                onClick={() => column.onClick(row, ACTION_TYPE.update)}
              />
            )
            : (
              <PlayArrowIcon
                sx={{
                  ...actionIconStyles,
                  background: (theme) => theme.colors.shamrockGreen
                }}
                onClick={() => column.onClick(row, ACTION_TYPE.update)}
              />
            )}
          <DeleteIcon
            sx={{
              ...actionIconStyles,
              background: (theme) => theme.colors.darkRed
            }}
            onClick={() => column.onClick(row, ACTION_TYPE.hardDelete)}
          />
        </div>
      )

    case TABLE_CELL_TYPE.video:
      return (
        <video
          width='150px'
          height='100px'
          controls
          style={{ cursor: 'pointer' }}
        >
          <source src={cellData} type='video/mp4' />
          Your browser does not support the video tag.
        </video>
      )

    case TABLE_CELL_TYPE.deleteAndViewButton:
      return (
        <div style={{ display: 'flex', columnGap: '10px', justifyContent: 'center' }}>
          <RemoveRedEyeRoundedIcon
            sx={{
              ...actionIconStyles,
              background: (theme) => theme.colors.shamrockGreen
            }}
            onClick={() => column.onClick(row, ACTION_TYPE.view)}
          />
          <DeleteIcon
            sx={{
              ...actionIconStyles,
              background: (theme) => theme.colors.darkRed
            }}
            onClick={() => column.onClick(row, ACTION_TYPE.delete)}
          />

        </div>
      )
    case TABLE_CELL_TYPE.dropdownOptions:
      return (
        <select
          value={cellData || column?.defaultValue || ''}
          onChange={(e) => {
            console.log('Selected Option:', e.target.value)
            column?.onChange && column.onChange(row, e.target.value)
          }}
          style={{
            padding: '6px',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          {column?.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )


    default:
      return cellData
  }
}

export default CellType

CellType.defaultProps = {
  column: {},
  row: {}
}

CellType.propTypes = {
  column: PropTypes.object.isRequired,
  row: PropTypes.object.isRequired
}
