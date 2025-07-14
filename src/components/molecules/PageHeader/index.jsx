import { Card, CardHeader, Typography } from '@mui/material'

const PageHeader = ({ titleText, subHeader, action }) => (
  <Card
    sx={{ width: '100%', margin: '30px 0 30px 0px' }}
    elevation={0}
  >
    <CardHeader
      title={
        <Typography style={{ fontWeight: 'bold', fontSize: '1.5rem' }} component='div'>
          {titleText}
        </Typography>
      } subheader={subHeader} action={action}
    />
  </Card>
)

export default PageHeader
