import PropTypes from 'prop-types'
import CustomTypography from 'components/ui-kit/Typography'

const InfoElement = ({ label, value }) => {
  return (
    <>
      <CustomTypography value={label} sx={{ color: (theme) => theme.colors.grey500 }} variant='subtitle2' />
      <CustomTypography value={value} variant='h6' />
    </>
  )
}

InfoElement.propTypes = {
  label: PropTypes.string,
  value: PropTypes.string
}

export default InfoElement
