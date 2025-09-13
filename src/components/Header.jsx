import React from 'react'
import {AppBar,Toolbar,Typography,styled}  from '@mui/material';

const Container = styled(AppBar)`
    background: #060606;
    position: static;
    border-bottom: 1px solid #2f2f2f;
    height: 9vh;
`;
const Header = () => {
  
    
  return (
    <Container position="static">
      <Toolbar>
      <Typography variant="h6" component="div">
        PLAYCODE
      </Typography>
    </Toolbar>

    </Container>
  )
}

export default Header
