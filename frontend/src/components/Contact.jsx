import { useState } from 'react';
import lady from '../assets/lady.jpg'
import guy from '../assets/nigga.jpg'
import { easeInOut, motion } from 'framer-motion';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import {Flex, Heading, Text, Box, Button, List, ListItem} from '@chakra-ui/react'

const Contact = () => {
   const [swipe, setSwipe] = useState(true)
  
   const handleSwipe = ()=>{
      setSwipe(false)
  }
    const handleCont = ()=>{
      setSwipe(true)
  }

    return ( 

   <Box 
   w={'100%'}
   h={{base: 'auto', md: '2xl'}}
   p={{base: '0 0 20px', md: '25px 0'}}
   as={motion.div}
   initial={{opacity: 0, x:"-100%"}} 
   animate={{opacity: 1, x:0}} exit={{opacity: 0, x:"-100%"}}
   transition={{ type:"tween", ease: easeInOut}} >
      {swipe &&
        <Flex as={motion.div}
            alignItems = 'center'
            justifyContent={'center'}
            flexDir={{base: 'column', md: 'row'}}
            h = {{base: '100%', lg: '100%'}}
            w = {{base: '100%', lg: '80%'}}
            mx={'auto'}
            initial={{x:"-70%"}} animate={{x:0}} exit={{x:"70%"}}
            transition={{ type:"tween", ease:easeInOut}}>
           <Box as='div'
             w={{base: '100%',  md:'50%'}}  
             h= {{base: '100%',  md: '100%'}}
              >
               <LazyLoadImage
               effect="blur" 
               src={lady} alt="contact pics" 
               style={{
                  width: '750px',
                  height: '621px',
                  objectFit: 'cover',
                  objectPosition: '0 -60px'
                  
                }}
               />
           </Box>
            <Box as='div'
              w = {{base: '100%', md: '50%'}}
              maxW = '100%'
              p =  {{base: '20px 10px', md: '0 15px'}}
              h= '100%'
              bg = '#ffffffff'
              display='flex'
              flexDirection='column'
              justifyContent='center'
              lineHeight='33px'
              >
               <Heading  as='h1'
                fontSize={{base: '20px', sm: '25px', md:'30px'}}
                color='salmon' mb={{base: '0px', md: '5px'}}>Contact Us</Heading>
               <Text as='p' color='#222'
               pb={{base: '3px', md: '7px'}}
               fontSize={{base: '16px', md: '17px'}}>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolores eos itaque ipsa aspernatur, quo perspiciatis. Illum dicta dolore laboriosam soluta suscipit! Suscipit, maxime amet! Quo iste, dicta dolore commodi similique facilis aut fuga magnam nulla et, nobis excepturi, officia perferendis ipsa mollitia dolor laboriosam distinctio! Eum fugiat hic laboriosam quibusdam, nulla sapiente rerum distinctio laborum voluptatibus. Recusandae, minus nisi! Quaerat facere itaque veritatis praesentium.</Text>
               <Button colorScheme='salmon' bg='salmon' textColor='white'onClick={handleSwipe}>Learn More</Button>
            </Box>
         </Flex>
      }
      {!swipe &&
       <Flex as={motion.div}
            alignItems = 'center'
            justifyContent={'center'}
            flexDir={{base: 'column-reverse', md: 'row'}}
            h = {{base: '100%', lg: '100%'}}
            w = {{base: '100%', lg: '80%'}}
            gap={{base: '5px', md: '0'}}
            mx={'auto'}
            initial={{x:"-70%"}} animate={{x:0}} exit={{x:"70%"}}
            transition={{ type:"tween", ease:easeInOut}}>
            <Box as='div'
                 w = {{base: '100%',md: '50%'}}
                 maxW = '100%'
                 p =  '0 25px'
                 h =  '100%'
                 bg = '#ffffffff'
                 display='flex'
                 flexDirection='column'
                 justifyContent='center'>
                  <Heading as='h1' fontSize={{base: '20px', sm: '25px', md:'30px'}}
                    color='salmon' mb={{base: '5px', md: '5px'}}>Map</Heading>
                  <List>
                     <ListItem  bg= '#fff' borderBottom='3px solid whitesmoke'>
                        <Text lineHeight='33px' fontSize={{base: '16px', md: '17px'}}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore minima, facere sit voluptas neque dolor reiciendis optio aliquam cupiditate commodi sunt distinctio tempore quas quaerat! Odio eligendi earum voluptatum</Text>
                     </ListItem>
                     <ListItem bg= '#fff' mb={'10px'} borderBottom='3px solid whitesmoke'>
                        <Text lineHeight='33px' fontSize={{base: '16px', md: '17px'}}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolore minima, facere sit voluptas neque dolor reiciendis optio aliquam cupiditate commodi sunt distinctio tempore quas quaerat! Odio eligendi earum voluptatum</Text>
                     </ListItem>
                  </List>
            
                  <Button  colorScheme='salmon' bg='salmon' textColor='white' onClick={handleCont}>Back</Button>
            </Box>
            <Box as='div'
             w={{base: '100%', sm:'100%', md:'50%'}}  
             h= {{base: '100%',  md: '100%'}}>
              <LazyLoadImage
               effect="blur" 
               src={guy} alt="contact pics" 
               style={{
                  width: '750px',
                  height: '621px',
                  objectFit: 'cover',
                  objectPosition: '0 -10px'
                  
                }}
               />
            </Box>
       </Flex>
   }
 </Box>
     );
}
 
export default Contact;