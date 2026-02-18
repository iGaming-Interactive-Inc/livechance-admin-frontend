import CustomTextField from 'components/ui-kit/TextField/index'

const DeclineContent = ({ declineReason, setDeclineReason }) => {
  return (
    <CustomTextField
      label='Reason for declining (optional)'
      value={declineReason}
      onChange={e => setDeclineReason(e.target.value)}
      multiline
      rows={3}
      fullWidth
      sx={{ mt: 1 }}
    />
  )
}

export default DeclineContent
