import { styled } from '@mui/material'

const StyledDiv = styled('div')({
  height: '500px',
  fontSize: 30,
  display: 'flex',
  justifyContent: 'center',
  alignContent: 'center'
})

const WorkInProgress = () => {
  return (
    <StyledDiv>
      <h3>
        Work in Progress...
      </h3>
    </StyledDiv>
  )
}

export default WorkInProgress
