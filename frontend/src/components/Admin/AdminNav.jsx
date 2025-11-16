import { Link } from "react-router-dom";
import { useNavigate} from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../redux/adminSlice";
import { setIsAdmin } from "../../redux/navSlice";
import { Box, Heading, List, Flex, ListItem, IconButton} from "@chakra-ui/react";
import {EditIcon, HamburgerIcon, CloseIcon} from '@chakra-ui/icons'
import { useState } from "react";

const AdminNav = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const admin = useSelector((state) => state.admin.admin);
    const { isAdmin } = useSelector((state) => state.nav);
    const [display, setDisplay] = useState(false)
    const [show, setShow] = useState(false)

 
    const handleHome = ()=>{
        dispatch(setIsAdmin(false));
        navigate("/");
    }

    const handleClick = () =>{
         dispatch(logout());
         navigate("/adminlogin");
    }

    const handleNavigate = ()=>{
        navigate('admin')
    }
    const hanleDisplay = () =>{
      setDisplay(!display)
  }

  const handledis = () =>{
      setDisplay(false)
  }
  const handledist = () =>{
      setShow(false)
  }

    const listStyles = {
      fontSize: {base: '14px', lg: '16px'},
      fontWeight: {base: '0', lg: '500'},
      color: '#555',
      ml: '7px',
      p:'5px 7px',
      borderRadius: '3px',
      ':hover': {
          bg: 'salmon'
      }
  }
  const lisStyles = {
      fontSize: {base: '14px', lg: '16px'},
      fontWeight: {base: '0', lg: '500'},
      color: '#555',
      p:'25px 30px',
      ':hover': {
        textDecoration: 'underline',
        textUnderlineOffset:'7px',
        color: 'salmon'
      }
  }
   
  return (  
    <Flex as='div'
        bg='#7d6b57'
        minH='10vh' 
        justifyContent={{base:'space-between', md:'space-evenly'}}
        alignItems='center'
        zIndex='20'
        width='100%'
        mx={'auto'}
        // p={{base: '0 20px',  lg: '0 0 0 10px'}}
        >
    
        <Heading as='h2' fontSize='20px'className='logo' onClick={handleHome}>Tailor App</Heading>
        
        {!admin && (
            <h4>Admin Login</h4>
        )}
        {admin && (
            <List>
            <Box as='div'
                bg='#fff'
                color='#777'
                border='1px solid #7d6b57'
                borderRadius='4px'
                p='6px 10px'
                display='inline-block'
                fontSize='1em'
                cursor='pointer'>
            <ListItem><span onClick={handleNavigate}>{admin.username}</span></ListItem>
            </Box>
            <Box as="div"
                bg='salmon'
                color='#fff'
                border='1px solid #7d6b57'
                borderRadius='4px'
                p='6px 8px'
                display='inline-block'
                fontSize='1em'>
                <ListItem><Link onClick={handleClick}>Logout</Link></ListItem>
                </Box>
            </List>
        )}

        {/* {!admin && (
        <Box display='flex' gap='4px' mb='4px'>
            <Box display={{base: 'block',  md: 'none'}}
                onClick={()=> setShow(!show)}
                cursor='pointer'>
            <IconButton 
                aria-label='options'
                bg='salmon'
                icon={<EditIcon/>}
            />
            </Box>
            <Box display={{base: 'block',  md: 'none'}}
                onClick={hanleDisplay}
                cursor='pointer'>
            <IconButton 
                aria-label='options'
                bg='salmon'
                icon= {display ? <CloseIcon/>: <HamburgerIcon/>}
            />
            </Box>
        </Box>  
        )}  */}

 </Flex>
    );
}
 
export default AdminNav;