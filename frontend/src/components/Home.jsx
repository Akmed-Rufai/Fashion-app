import sketch from '../assets/sketch.jpg'
import { easeInOut, motion } from 'framer-motion';
import lady from '../assets/lady.jpg'
import AOS from 'aos';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import { useEffect, useState, useCallback } from 'react';
import { Flex, Heading, Button, Text, Box, Image, Input, Textarea, FormControl} from '@chakra-ui/react'

const Home = () => {

const MotionText = motion(Text);
const MotionImage = motion(Image);

  const images =['https://media.istockphoto.com/id/1357062926/vector/vector-illustration-material-of-a-man-who-operates-a-smartphone-check-smartphone-business.jpg?s=612x612&w=0&k=20&c=SCLGArTu5Vf4caPVBxPl_qqF_7D4MTr4ubNxWZZr69U=',
  'https://media.istockphoto.com/id/1488384799/vector/woman-dressmaker-or-clothes-designer-at-work-standing-nearby-mannequin-isolated-on-white.jpg?s=612x612&w=0&k=20&c=dWuxuhZfpSwy2kwLVVws-PXR4wvMb8phEMwcEgkCb5k=',
  'https://media.istockphoto.com/id/1481628430/vector/hangers-with-dresses-and-clothes-in-store-shop-assistant-helps-to-choose-product-during.jpg?s=612x612&w=0&k=20&c=DoMHkKsz4UslYo4QPyu7ZzPSrn7-23Mr1HEOGkeKviY=',
  'https://media.istockphoto.com/id/1739258389/vector/african-american-groom-preparing-for-wedding-day-tailor-proposal-suit-for-groom.jpg?s=612x612&w=0&k=20&c=rNw2UPK2s9dSi0jMXtrAgiZGdgnM_uPycy7LwKhssUI=',
  'https://media.istockphoto.com/id/2151703044/vector/young-delivery-man-give-the-package-to-customer.jpg?s=612x612&w=0&k=20&c=Lw0f8H5wuldO7HSMbUrONQVLhL3fFReJCE2dfU1ghnQ='

  ]

  const imag =[
    'https://media.istockphoto.com/id/2148575947/vector/young-man-character-talking-on-mobile-phone.jpg?s=612x612&w=0&k=20&c=88xDx1gvnv-52Adz10rg2rjtajy0e98Lsc6P_5jnGe0=',
    'https://media.istockphoto.com/id/623104770/vector/safety-inspector-icon.jpg?s=612x612&w=0&k=20&c=2OnD0kGypz4bWJE1sanySShl6Q4ZfZ4flxJr2f8-ZYQ=',
    'https://media.istockphoto.com/id/1405583336/vector/the-businessman-is-registered-a-person-stands-behind-a-persistent-registration.jpg?s=612x612&w=0&k=20&c=lGc5uxbefKp6PSqFMW6kAvK5LZ7QRyzOMqYYg2w_tEU=',
    'https://media.istockphoto.com/id/2157308530/vector/young-tailor-with-a-measuring-tape-around-his-neck.jpg?s=612x612&w=0&k=20&c=KqWKXZWQfTJx30xio6J1wUPsTd3lNRhCbe3c6NjSpAc='
  ]

    const secSlide = [
    { im:images[0], heading: 'step 1', test: 'Sign up and Login'},
    { im: images[1], heading: 'step 2', test: 'Go to service'},
    { im: images[2], heading: 'step 3', test: 'Go to Store and Catalog for already made product'},
    {im: images[3], heading: 'step 4', test: 'Inquiry and Purchase an Item'},
    { im: images[4], heading: 'step 5', test: 'Deliverd to you any where'},
  ]
    const adSlide = [
    { im:imag[0], heading: 'step 1', test: 'Getting in contact with us'},
    { im: imag[1], heading: 'step 2', test: 'Sending our Agent to you'},
    { im: imag[2], heading: 'step 3', test: 'Getting registered'},
    {im: imag[3], heading: 'step 4', test: 'Getting started'},
    { im: imag[0], heading: 'step 5', test: 'Deliverd to you any where'},
    { test: 'OR' } // <-- ADD THIS SO LENGTH IS 6
  ]

  const [curr, setCurr] = useState(0)
  const [arrow, setArrow] = useState(false)

const next = useCallback(() => {
  setCurr(prev => (prev === secSlide.length - 1 ? 0 : prev + 1));
}, [secSlide.length]);

  useEffect(()=>{
    const slideInt = setInterval(next, 2000)
    return () => clearInterval(slideInt);

  },[ next])

  useEffect(()=>{

      AOS.init();
  }, [])

return ( 
  <div width='100vw' className="home" initial={{opacity: 0, y:"-100%"}} 
    animate={{opacity: 1, y:0}}
    transition={{type:"tween", ease:easeInOut}}>
        <Flex  as='div'
          height='500px'
          width='100%'
          backgroundImage={lady}
          backgroundSize='cover'
          backgroundPosition={{base:'right 0', md:'right -180px'}}
          backgroundRepeat='no-repeat'
          backgroundColor='#bdb08bff'
          position='relative'
          >
          <Box as='div' maxW='45%' position={'absolute'} left={'60px'} top={'47%'}
           transform={'translateY(-50%)'} >
              <Heading as='h1'
               color='#ff4757' 
               mb='5px'
               fontWeight={{base: '500', md: '700', lg:'800'}}
               fontSize={{base: '30px',  md: '45px'}}
               letterSpacing={{base: '2px', md:'5px'}}
               minW={{base:'250px', sm:'350px', md:'500px'}}
               >
               Modern Tailoring</Heading>
              <Text as='h3'
               color='white' 
               fontWeight='medium'
               textAlign={'justify'}
               wordBreak={'break-all'}
               w={{base: '100%', md:'100%', lg: '85%'}}
               maxW='100%' 
               lineHeight ={{base: '25px', sm:'29px',}}
               fontSize={{base: '16px', lg: '18px'}}>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ab fugiat harum minus architecto iusto odio excepturi dolore. Voluptatibus, velit maxime maiores, atque repellat amet, illum unde delectus fugit sequi</Text>
              <Button colorScheme='salmon' mt='7px' bg='#ff4757' p='0 20px'
               textColor = 'white'>
                Get Started
              </Button>
          </Box>
          <div className="fade"></div>
        </Flex>
     
        <Flex as='div' flexDir={{base:'column', md:'row'}} backgroundColor={'#f5f5f5'} m={'5px 0'} px={{base:'10px', sm:'30px', md:'50px', lg:'100px'}} py={'20px'}
          justifyContent='space-between' alignItems='center' gap={{base:'1rem', md:'3rem'}}
           width = '100%' h={{base:'auto', lg:'400px'}}>
            <Box w={{base:'100%', md:'50%', lg:'40%'}}>
              <Image
                data-aos="fade-left"
                src='https://plus.unsplash.com/premium_photo-1695844419111-eaf2f7bb5d01?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjUwfHxuaWdlcmlhJTIwbmF0aXZlJTIwY2xvdGhpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600' 
                w={{ base: "100%", sm: "800px", lg: "500px" }}
                h= "350px"
                loading='lazy'
                objectFit="cover"
              />
            </Box>
              <Box as={motion.div} w={{base:'100%', md:'50%', lg:'50%'}} data-aos='fade-right'>
              <Heading as='h4'
               color='#ff4757' 
               fontSize={{base:'18px', md:'20px', lg:'28px'}}
               mb={'5px'}
               letterSpacing='2px'>
                Making You Look Your Best</Heading>
              <Text as='p' lineHeight='29px' color={'#222'}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Asperiores ipsum, odio porro sunt tenetur eos architecto atque. Dolor alias quasi ratione dolores obcaecati nobis illo earum sapiente sit deserunt veritatis incidunt culpa saepe quisquam corrupti ipsum omnis, explicabo facilis asperiores reiciendis.</Text>
              <Button colorScheme='salmon' mt='7px' bg='#ff4757' p='0 20px'
              textColor='white' data-aos='fade-up'>
              Know More
              </Button>
            </Box>
          </Flex>
        <Box as='div' h={{base:'auto', lg:'400px'}} width = '100%' bg='#dcba88'
          flexDirection={'column'} justifyContent={'center'} py={'10px'}
           px={{base:'10px', sm:'30px'}}
           alignItems={'center'} display={'relative'}>
          <Box bg='whiteAlpha.400' display={'absolute'} h='100%' w='100%' top={'0'} left={'0'}>
            <Flex justifyContent='center'flexDir={{base:'column', md:'row'}}
             h={'100%'} alignItems={'center'} p={'10px'}>
              <Box w={{base:'100%', md:'50%', lg:'40%'}}>
              <Image
                data-aos="fade-left"
                src={sketch}
                w={{ base: "100%", sm: "800px", lg: "430px" }}
                h= "350px"
                loading='lazy'
                objectFit="cover"
              />
                </Box>
                <Box as='div' width={{base:'100%', md:'45%'}} p={'20px'} data-aos='fade-right'>
                  <Heading as='h4' color='#ff4757' fontSize='20px' 
                  fontWeight='500' letterSpacing='1px' mb={'10px'}>Sketch and Fit</Heading>
                  <Text lineHeight='33px' color={'#222'}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quam modi soluta repellat neque sapiente cum distinctio, delectus doloribus corrupti quaerat fuga aperiam, quod, aut pariatur
                  delectus doloribus corrupti quaerat fuga aperiam, quod, aut pariatur.</Text>
                  <Button colorScheme='salmon' mt='7px' bg='#ff4757' p='0 20px'
                  textColor='white' data-aos='fade-up'>
                  Know More
                  </Button>
                </Box>
            </Flex>
          </Box>
        </Box>
      <Box
        p="10px 40px"
        mt="5px"
        position="relative"
        bg="#f5f5f5"
        h={{base:'auto', md:'400px'}}
        w="100%"
        textAlign="center"
      >
      <Heading
        color="#ff4757"
        fontSize="20px"
        mb="4px"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
      >
        How it Works
      </Heading>

      <Text >
        {!arrow ? 'For Users' : 'For Business'}
      </Text>

        {!arrow ? (
          <Flex justifyContent="space-between" w="100%" alignItems="start" bg="white" pl={{base:'0', lg:'70px'}}>
            <Flex w={{base:'100%', md:'80%', lg:'60%'}} flexDir={{base:'column', md:'row'}}  gap="2rem" alignItems="center" px={{base:'60px', sm:'30px', lg:'0'}}>
              {secSlide[curr].im && (
                <Box w={{base:'100%', md:'60%', lg:'40%'}}>
                <MotionImage
                  src={secSlide[curr].im}
                  width="370px"
                  height="310px"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                />
                </Box>
              )}
              <Box textAlign="left" width={{base:'100%', md:'45%'}}>
                {secSlide[curr].heading && (
                  <MotionText
                    as="h3"
                    color='#ff4757'
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    textAlign={{base:'center', md:'left'}}
                  >
                    {secSlide[curr].heading}
                  </MotionText>
                )}
                <MotionText
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  textAlign={{base:'center', md:'left'}}
                >
                  {secSlide[curr].test}
                </MotionText>
              </Box>
            </Flex>
          </Flex>
        ) : (
          <Flex justifyContent="space-between" w="100%" h="85%" alignItems="start" bg="white" pr="70px" flexDirection="row-reverse">
            <Flex flexDirection="row-reverse" flexDir={{base:'column', md:'row'}} w="60%" gap="2rem" alignItems="center">
              {adSlide[curr].im && (
                <Box w={{base:'100%', md:'50%', lg:'40%'}}>
                <MotionImage
                  src={adSlide[curr].im}
                  width="370px"
                  height="310px"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                />
                </Box>
              )}
              <Box textAlign="left" width={{base:'100%', md:'45%'}}>
                {adSlide[curr].heading && (
                  <MotionText
                    as="h3"
                    color='#ff4757'
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    {adSlide[curr].heading}
                  </MotionText>
                )}
                <MotionText
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  {adSlide[curr].test}
                </MotionText>
              </Box>
            </Flex>
          </Flex>
        )}

        {/* Arrow Button */}
        <Box
          position="absolute"
          top={{base:'13%', sm:'13%', md:'30%', lg: '50%' }}
          right={{base:'60%', sm:!arrow ? '7%' : '70%', lg: !arrow ? '20%' : '70%' }}
          onClick={() => setArrow(!arrow)}
        >
          {!arrow ? (
            <Flex alignItems="center" gap="10px">
              <i className="fa-solid fa-circle-chevron-right fa-3x"></i>For Business
            </Flex>
          ) : (
            <Flex alignItems="center" gap="10px">
              <i className="fa-solid fa-circle-chevron-left fa-3x"></i>Go Back
            </Flex>
          )}
        </Box>
      </Box>

        <Box as='div' bg= '#333;' width = '100%' h={{base:'auto', lg:'300px'}}
         mt='5px' mb={'20px'}> 
          <Heading  data-aos='fade-down'
          as={'h2'} color='#ff4757' fontSize='18px'textAlign='center'
          letterSpacing='2px' pt={'10px'} mb={'10px'}>Have A Question</Heading>
          <Box as='div' display={'flex'} justifyContent={'center'} w={{base:'100%', md:'70%'}}
           maxW={'100%'} mx={'auto'}>
            <form className='form' data-aos='fade-right'>
              <FormControl width='100%'mb='3px' color={'white'}>
                 <Input type="text" placeholder='Email' bg={'#222'}/>
              </FormControl>
              <FormControl width='100%' mb='3px' color={'white'}>
                 <Input type="text" placeholder='Phone' bg={'#222'} />
              </FormControl>
              <FormControl width='100%' mb='10px' color={'white'}>
                  <Textarea placeholder='Have a Question...' bg={'#222'}></Textarea>
              </FormControl>
              <Button data-aos='fade-up'
              type='submit' bg={'#ff4757'} colorScheme='salmon' width={'100%'}>Submit</Button>
            </form>
          </Box>
        </Box>
    </div>
     );
}
 
export default Home;