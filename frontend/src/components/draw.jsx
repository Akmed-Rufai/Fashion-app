import { Drawer, 
    DrawerBody,
    DrawerHeader,
    DrawerFooter,
    DrawerOverlay,
    DrawerContent,
    DrawerCloseButton, useDisclosure, Button, ListIcon, Text, Flex,  ListItem, IconButton, Box, List, Divider,
   } from "@chakra-ui/react";
import { ChevronDownIcon } from "@chakra-ui/icons";
import { BiSolidUserCircle,  BiMenuAltRight, BiUser, BiMenu } from "react-icons/bi";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from "../redux/authSlice";
import { logoutAdmin } from "../redux/authSlice";




export function DrawerExa(){

const {isOpen, onOpen, onClose} = useDisclosure()
const btnRef = useRef()
const { user } = useSelector((state) => state.auth);
const { admin } = useSelector((state) => state.admin);
const dispatch = useDispatch();
const navigate = useNavigate()

const listStyles = {
    fontSize: {base: '18px', lg: '16px'},
    fontWeight: {base: '0', lg: '500'},
    color: '#555',
    p:'10px 30px',
    borderRadius: '3px',
}

 const handleLogout = () => {
    if (user) dispatch(logoutUser());
    if (admin) dispatch(logoutAdmin());
    navigate("/");
    onClose();
  };


return (
   
    <>
    <Box onClick={onOpen} display='flex' alignItems='center' bg={'none'}>
       <Box display={'flex'} alignItems={'center'} cursor={'pointer'}>
         <span style={{display: 'inline-block',
             fontSize:'30px', marginRight: '1px', }}>
            <BiSolidUserCircle color="white"/></span>
            <Text textColor='white'>{user ? user.username : admin ? admin.username : ''}</Text>
       </Box>
    </Box>
   
    <Drawer
    btnRef= {btnRef}
    isOpen={isOpen}
    placement='right'
    onClose={onClose}
    finalFocusRef={btnRef}
    >
    <DrawerOverlay>
    <DrawerContent>
        <DrawerCloseButton/>
            <DrawerHeader display='flex' justifyContent='center'
             alignItems='center' p='40px 0 10px' flexDir='column'>
            <IconButton 
            aria-label='options'
            color='#555'
            bg='#f1f1f1'
            h='150px'
            w='150px'
            borderRadius='50%'
            fontSize='70px'
            icon={<BiUser/>}
            />
            <Text mt='5px'> {user ? user.username : admin ? admin.username : ''}</Text>
            </DrawerHeader>
            <Divider/>
            <DrawerBody mt={'20px'}>
              <List>
                {user ? '' : admin ? <ListItem sx={listStyles}><Link to ="/admin/uploads" onClick={onClose}>Home</Link></ListItem>: ''}
                <ListItem sx={listStyles}><Link to ="userprofile" onClick={onClose}>Profile</Link></ListItem>
                <ListItem sx={listStyles}><Link to ="history" onClick={onClose}>History</Link></ListItem>
                <ListItem sx={listStyles}><Link to ="message" onClick={onClose}>Message</Link></ListItem>
              </List>
            </DrawerBody>
            <DrawerFooter>
            <Button
                onClick={handleLogout}>
                Logout
            </Button>
            </DrawerFooter>
    </DrawerContent>
    </DrawerOverlay>
    </Drawer>
    </>
)

}

export function DrawerExam(){

const {isOpen, onOpen, onClose} = useDisclosure()
const btnRef = useRef()


const listStyles = {
    fontSize: {base: '18px', lg: '16px'},
    fontWeight: {base: '0', lg: '500'},
    color: '#555',
    ml: '15px',
    p:'10px 30px',
    borderRadius: '3px',
    ':hover': {
        textDecoration: 'underline',
        textUnderlineOffset:'7px',
        color: 'salmon'
    }
}


return (

    <>
    <Box ref={btnRef} display={{base: 'block',  md: 'none'}}
        onClick={onOpen}
        cursor='pointer'>
        <IconButton 
        aria-label='options'
        bg='salmon'
        color='#555'
        fontSize='25px'
        icon={<BiMenuAltRight/>}
        />
    </Box>
    <Drawer
    isOpen={isOpen}
    placement='top'
    onClose={onClose}
    finalFocusRef={btnRef}
    >
    <DrawerOverlay>
    <DrawerContent h='400px' display='flex' flexDir='column' alignItems='center'
     p='60px 0 30px' mt='58px' bg='#000'>
        <DrawerCloseButton fontSize='20px' color='#555'/>
            <DrawerBody>
                <List>
                <ListItem sx={listStyles}><Link to ="/" onClick={onClose}>Home</Link></ListItem>
                <ListItem sx={listStyles}><Link to ="contact" onClick={onClose}>Contact</Link></ListItem>
                <ListItem sx={listStyles}><Link to ="service/shirt" onClick={onClose}>Service</Link></ListItem>
                <ListItem sx={listStyles}><Link to ="catalog" onClick={onClose}>Catalogue</Link></ListItem>
                <ListItem sx={listStyles}><Link to ="shop" onClick={onClose}>Shop</Link></ListItem>
                </List>
            </DrawerBody>
        </DrawerContent>
    </DrawerOverlay>
    </Drawer>
    </>
)

}
export function DrawerExamp(){

const {isOpen, onOpen, onClose} = useDisclosure()
const btnRef = useRef()

return (

    <>
    <Box ref={btnRef} display={{base: 'block',  md: 'none'}}
        onClick={onOpen}
        cursor='pointer'>
        <IconButton 
        aria-label='options'
        bg='salmon'
        color='#555'
        fontSize='25px'
        icon={<BiUser/>}
        />
    </Box>
    <Drawer
    isOpen={isOpen}
    placement='left'
    onClose={onClose}
    finalFocusRef={btnRef}
    >
    <DrawerOverlay>
    <DrawerContent h='85%'
     p='60px 0 30px' mt='58px'>
        <DrawerCloseButton fontSize='20px' color='#555'/>
            <DrawerBody>
              <List>
                <ListItem mt='30px' w='100%' fontSize='25px'><Link to ="/">Profile</Link></ListItem>
                <ListItem mt='30px' w='100%'><Link to ="contact">History</Link></ListItem>
                <ListItem mt='30px' w='100%'><Link to ="service/shirt">Messages</Link></ListItem>
                <ListItem mt='30px' w='100%'><Link to ="catalog">Shop</Link></ListItem>
                <ListItem mt='30px' w='100%'><Link to ="shop">Tailors</Link></ListItem>
              </List>
            </DrawerBody>
    </DrawerContent>
    </DrawerOverlay>
    </Drawer>
    </>
)

}

export function DrawerExampl(){

const {isOpen, onOpen, onClose} = useDisclosure()
const btnRef = useRef()

const sideStyle={
    mt: '30px',
    fontSize: '18px',
    ':hover': {
        fontSize: '28px'
    }
}

return (

    <>
    <Box ref={btnRef}
        onClick={onOpen}
        cursor='pointer'>
       <IconButton 
        aria-label='options'
        colorScheme="salmon"
        color='#555'
        bg='none'
        fontSize={{base: '30px', md: '40px'}}
        position='absolute'
        top={{base: '15px',  md:'14%'}}
        left={{base: '10px', md: '37%'}}
        icon= {<BiMenu/>}
        />
    </Box>
    <Drawer
    isOpen={isOpen}
    placement='left'
    onClose={onClose}
    finalFocusRef={btnRef}
    >
    <DrawerOverlay>
    <DrawerContent 
     p='70px 30px' mt='55px'>
        <DrawerCloseButton fontSize='25px' color='#555'/>
        <DrawerBody>
            <List transition='10s'>
            <ListItem sx={sideStyle}><Link to ="/profile">Profile</Link></ListItem>
            <ListItem sx={sideStyle}><Link to ="/contact">History</Link></ListItem>
            <ListItem sx={sideStyle}><Link to ="/service/shirt">Messages</Link></ListItem>
            <ListItem sx={sideStyle}><Link to ="/catalog">Shop</Link></ListItem>
            <ListItem sx={sideStyle}><Link to ="/shop">Tailors</Link></ListItem>
          </List>
        </DrawerBody>
    </DrawerContent>
    </DrawerOverlay>
    </Drawer>
    </>
)
}

