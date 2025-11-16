import { Link } from "react-router-dom";
import { Flex, Text, List, ListItem, Box, Heading, ListIcon } from "@chakra-ui/react";
import {CalendarIcon, EditIcon} from '@chakra-ui/icons'

const Footer = () => {
   const listStyles = {
      mb: {base: '10px', lg: '10px'},
      ':hover': {
         textDecoration: 'underline',
         textUnderlineOffset:'7px',
      }
   }
   const boxStyles = {
      w: {base: '100%', sm: '35%', md:'40%', lg:'20%'},
      // maxW: {base: '70%', md: '80%', lg:'90%'}
      textAlign: {base:'center', sm: 'left'},
      display: {base: 'flex', sm: 'block'},
      alignItems: 'center',
      flexDirection: 'column'
   }
    return ( 
      <Box as="div">
         <Flex as='div'
            justifyContent='center'
            gap= {{base: '.8rem', lg: '.3rem'}}
            p={{base: '20px', lg: '35px 50px'}}
            flexWrap='wrap'>
            <Box as="div" sx={boxStyles}>
               <Heading  
                as='h3'
                mb={{base: '5px', md: '10px'}} 
                color='salmon' 
                fontSize={{base: '16px', md: '20px'}}>
                  Tailor App
               </Heading>
               <Box as="div" w={'50px'} >
                  <Flex w={'100px'} gap={'10px'} wrap={'wrap'} color={'white'} >
                     <i className="fa-brands fa-facebook fa-2x"></i>
                     <i className="fa-brands fa-x-twitter fa-2x"></i>
                     <i className="fa-brands fa-tiktok fa-2x"></i>
                     <i className="fa-brands fa-instagram fa-2x"></i>
                     <i className="fa-brands fa-github fa-2x"></i>
                     <i className="fa-brands fa-reddit fa-2x"></i>
                  </Flex>
               </Box>
            </Box>
            <Box as="div" sx={boxStyles}>
               <Heading 
                as='h3'
                mb={{base: '5px', md: '10px'}} 
                color='salmon' 
                fontSize={{base: '16px', md: '20px'}}>
                  Navigation
               </Heading>
               <List>
                  <ListItem sx={listStyles}><Link to='/'>Home</Link></ListItem>
                  <ListItem sx={listStyles}><Link to='/contact'>Contact</Link></ListItem>
                  <ListItem sx={listStyles}><Link to='/service'>Service</Link></ListItem>
                  <ListItem sx={listStyles}><Link to='catalogue'>Catalogue</Link></ListItem>
               </List>
            </Box>
            <Box as="div" sx={boxStyles}>
               <Heading 
                as='h3'
                mb={{base: '5px', md: '10px'}} 
                color='salmon' 
                fontSize={{base: '16px', md: '20px'}}>
                  About Us
               </Heading>
               <List>
                  <ListItem mb='10px'>Tailors</ListItem>
                  <ListItem mb='10px'>Users</ListItem>
                  <ListItem mb='10px'>Office Hours</ListItem>
                  <ListItem mb='10px'>Customer Rep</ListItem>
               </List>
            </Box>
            <Box as="div" sx={boxStyles}>
               <Heading 
                as='h3'
                mb={{base: '5px', md: '10px'}} 
                color='salmon' 
                fontSize={{base: '16px', md: '20px'}}>
                  Contact Us
               </Heading>
               <List>
                  <ListItem mb='10px'><Text>akmedr29@gmail.com</Text></ListItem>
                  <ListItem mb='10px'><Text>07037310077, 08104453316</Text></ListItem>
                  <ListItem mb='10px'><Text>Block B13 Flat 4 Games Villa</Text></ListItem>
               </List>
            </Box>
         </Flex>
         <hr style={{width: '85%', margin: 'auto'}}/>
         <Text as='p' textAlign='center' p='20px' color='salmon'>Copyright Tailor App, 2022</Text>
      </Box>

     );
}
 
export default Footer;