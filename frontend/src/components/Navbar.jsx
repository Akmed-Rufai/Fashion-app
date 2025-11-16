import { Link} from "react-router-dom";
import { useNavigate} from "react-router-dom";
import { Box, Heading, List, Flex, ListItem, IconButton } from "@chakra-ui/react";
// import { HamburgerIcon, CloseIcon } from '@chakra-ui/icons'
// import { BiSolidUser } from "react-icons/bi";
import { useState, useEffect } from "react";
import { DrawerExa, DrawerExam, DrawerExamp } from '../components/draw';
import { BiBorderRadius } from "react-icons/bi";
import { BiCartAlt, BiFilter} from "react-icons/bi";
import { useDisclosure } from "@chakra-ui/react";
import { useSelector, useDispatch } from "react-redux";
import { setIsAdmin } from "../redux/navSlice";


const Navbar = ({openCart}) => { 
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const [display, setDisplay] = useState(false)
    const [show, setShow] = useState(false)
    const { isOpen, onOpen, onClose } = useDisclosure();
      // Redux state
    const user = useSelector((state) => state.auth.user);
    const admin = useSelector((state) => state.admin.admin);
    const isAdmin = useSelector((state) => state.nav.isAdmin);

   

    // useEffect(() => {
    //   window.addEventListener('scroll', position);
    //   return () => window.removeEventListener('scroll', position);
    // }, []);
    
    const handleHome = ()=>{
        navigate('/')
    }
    // const handelNav = () => {
    //     setIsAdmin(true)
    // }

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
        color: 'white',
        ml: '7px',
        p:'5px 7px',
        ':hover': {
            bg: '#b9a366ff',
            borderRadius: '2px',
            textUnderlineOffset:'7px'
        }
    }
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

    const isLoggedIn = user || admin

       
  return (  
    <Flex as='div'
        bg='#7a5c34'
        transition='background 1s ease'
        justifyContent={{base:'space-between', md:'space-evenly'}}
        alignItems='center'
        width='100%'
        mx={'auto'}
        letterSpacing='1px'
        zIndex={'100'}
        p={{base: '0 20px',  lg: '0 0 0 20px'}}
        >
    
        <Heading as='h2' fontSize ={{base: '15px', md: '20px'}}
        className='logo'onClick={handleHome}>Tailor App</Heading>
   
        <Box>
          <List display={{base: 'none', md: 'flex'}}>
              <ListItem sx={listStyles}><Link to ="/">Home</Link></ListItem>
              <ListItem sx={listStyles}><Link to ="contact">Contact</Link></ListItem>
              <ListItem sx={listStyles}><Link to ="service/shirt">Service</Link></ListItem>
              <ListItem sx={listStyles}><Link to ="catalog">Catalogue</Link></ListItem>
              <ListItem sx={listStyles}><Link to ="shop">Store</Link></ListItem>
          </List>
        </Box>
    
        <Box>
        {!isLoggedIn ?(
        <Box>
           <Box>
            <List display={{base: display ? 'block': 'none', md: 'none'}}
            bg='#000'
            position='absolute'
            top='80%'
            left='0'
            w='100%'
            h='70vh'
            textAlign='center'
            p='20px 0'>
             <ListItem sx={lisStyles}><Link to ="/" onClick={handledis}>Home</Link></ListItem>
             <ListItem sx={lisStyles}><Link to ="contact" onClick={handledis}>Contact</Link></ListItem>
             <ListItem sx={lisStyles}><Link to ="service/shirt" onClick={handledis}>Service</Link></ListItem>
             <ListItem sx={lisStyles}><Link to ="catalog" onClick={handledis}>Catalogue</Link></ListItem>
             <ListItem sx={lisStyles}><Link to ="shop" onClick={handledis}>Store</Link></ListItem>
            </List>
            </Box>

            <Box>
              <List display={{base: 'none', md: 'flex'}}>
                <ListItem sx={listStyles}><Link to="login">Login</Link></ListItem>
                <ListItem sx={listStyles}><Link to="register">Register</Link></ListItem>
              </List> 
            </Box>

          <Box>
            <List
            display={{base: show ? 'block': 'none', md: 'none'}}
            bg='#111'
            position='absolute'
            top='80%'
            right='0'
            w='100%'
            h='70vh'
            textAlign='center'
            p='30px 0'>
                <ListItem sx={lisStyles}><Link to="login" onClick={handledist}>Login</Link></ListItem>
                <ListItem sx={lisStyles}><Link to ="admin">Admin</Link></ListItem>
            </List> 
          </Box>
         </Box>
        ): ''}
      <Box as="div">
        {isLoggedIn ? (
          <Box display={{base: 'none', md: 'flex'}} gap={{ base: 'none', md: '10px'}}>
           <DrawerExa isOpen={isOpen} onClose={onClose}/>
          <Flex>
            <IconButton 
            aria-label='options'
            bg='salmon'
            mr={'3px'}
            color="white"
            fontSize='20px'
            icon={<BiFilter/>}/>

            <IconButton 
            aria-label='options'
            bg='none'
            fontSize='35px'
            color="white"
            onClick={openCart}
            icon={<BiCartAlt/>}
            />
          </Flex>
          </Box>
        ): ''}

      {isLoggedIn ? (
        <Box mb='4px' display='flex' gap='4px'>
          <DrawerExamp/>
          <DrawerExam/>
        </Box>  
      ): ''}  
    {!isLoggedIn ?  (
      <Box display='flex' gap='4px' mb='4px'>
        <Box display={{base: 'block',  md: 'none'}}
            onClick={()=> setShow(!show)}
            cursor='pointer'>
          <IconButton 
            aria-label='options'
            bg='salmon'
            fontSize='20px'
            // icon={<BiSolidUser/>}
          />
        </Box>
        <Box display={{base: 'block',  md: 'none'}}
            onClick={hanleDisplay}
            cursor='pointer'>
          <IconButton 
            aria-label='options'
            bg='salmon'
            // icon= {display ? <CloseIcon/>: <HamburgerIcon/>}
          />
        </Box>
     </Box>  
         ):''}  
      </Box>   
  </Box>
     
 </Flex>
    );
}
 
export default Navbar;