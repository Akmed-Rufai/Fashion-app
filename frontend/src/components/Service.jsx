import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";
import { Box, Text, IconButton } from "@chakra-ui/react";

    const lisStyles = {
        fontSize: {base: '14px', lg: '16px'},
        fontWeight: {base: '0', lg: '500'},
        p:'25px 30px',
        ':hover': {
          textDecoration: 'underline',
          textUnderlineOffset:'7px',
          color: 'salmon'
        }
    }

const Service = () => {
    const [click, setClick] = useState(false)
  
    return ( 
    <Box    
      display= 'flex'
      w= '100%'
      pt= {{base: !click ? '0' : '70px', md:'15px'}}
      pb={'20px'}
    > 
    {!click && (
      <IconButton
        aria-label="Next"
        icon={<i className="fas fa-angle-double-right" style={{ color: 'white' }}></i>}
        size="lg"
        bg={'#7a5c34'}
        colorScheme="#7a5c34"
        onClick={()=> setClick(true)} 
        position={'absolute'}
        top={'10px'}
        left={'10px'}
        color={'red'}
        zIndex={'1000'}
      />
      )}

  
       <Sidebar click={click} setClick={setClick}/>  

      <Outlet/>
   </Box>
   
     );
}
 
export default Service;