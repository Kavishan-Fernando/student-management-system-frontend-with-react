import { Button, Grid, Input, Typography } from '@mui/material'
import { useEffect, useState } from 'react';



const UserFormNew= ({adduser,submitted}) =>{


  const [name,setName] = useState('');
  const [id, setId] = useState(0);

  useEffect(()=>{
    if(!submitted){
      setId(0);
      setName('');
    }
  },[submitted])

    return(
        <Grid
        container
        spacing={12}
        sx={
            {
                backgroundColor:'#ffffff',
                marginBottom : '30px',
                display:'block'

                
            }
        }
    
    >
      
      <Grid item xs={12}>
        <Typography component={'h1'} sx={{color:'#000000'}}></Typography>

      </Grid>

      <Grid item xs={12} sm={6} sx={{display:'flex'}}>
        <Typography component={'label'} sx={{color:'#000000', margiRight:'20px', fontSize:'16px', width:'100px',display:'block'}} htmlFor='id'>ID</Typography>
      
      <Input
        type='number'
        id='id'
        name='id'
        sx={{width:'400px'}}
        value={id}
        onChange={e =>setId(e.target.value)}
      />
      </Grid>

      <Grid item xs={12} sm={6} sx={{display:'flex'}}>
        <Typography component={'label'} sx={{color:'#000000', margiRight:'20px', fontSize:'16px', width:'100px',display:'block'}} htmlFor='id'>Name</Typography>
      <Input
        type='text'
        id='name'
        name='name'
        sx={{width:'400px'}}
        value={name}
        onChange={e => setName(e.target.value)}
      />
      </Grid>

      <Button
        sx={
          {
            margin:'auto',
            marginBottom:'20px',
            backgroundColor:'#00c6e6',
            color:'#000000',
            marginLeft:'15px',
            marginTop:'20px',
            '&:hover':{
              opacity:'0.7',
              backgroundColor:'#00c6e6'
            }
          }
        }
        onClick={()=>adduser({id,name})}
        >
          Add
      </Button>      

    </Grid>
    );

    
}

export default UserFormNew;
