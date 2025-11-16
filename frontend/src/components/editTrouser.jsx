import { useState, useEffect} from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Flex, Input, Image, Button } from '@chakra-ui/react';
import { easeInOut, motion } from 'framer-motion'
import { editContext3 } from '../redux/appSlice'
import { useDispatch, useSelector } from 'react-redux';

const API_URL = import.meta.env.VITE_API_URL;

const EditTrouser = () => {
   let navigate = useNavigate()
   const {id} = useParams()
   const dispatch = useDispatch();

   const { user } = useSelector((state) => state.auth);

    const [trouser, setTrouser] = useState({
        length:"",
        ankle:"",
        waist:"",
        thigh:""
    })

    const handleSubmit = async(e)=>{
        e.preventDefault()

        if(!user){
            return
        }


    const response = await fetch(`${API_URL}/api/trouser/${id}`, {
        method: 'PUT',
        headers:{
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.token}`
        }, 
        body: JSON.stringify(trouser)
    })

    const data = await response.json()

        if(response.ok){
            dispatch(editContext3(data));
            navigate('/userprofile')
        }
        
        }

     const handleChange = (e)=>{
       setTrouser({...trouser, [e.target.name]:e.target.value})
    }
    useEffect(() => {
    const fetchTrouser = async () => {
      const response = await fetch(`${API_URL}/api/trouser/${id}`, {
        headers: {
          'Authorization': `Bearer ${user?.token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setTrouser({
          length: data.length || "",
          ankle: data.ankle || "",
          waist: data.waist || "",
          thigh: data.thigh || ""
        });
      } else {
        console.error("Failed to fetch shirt data:", data);
      }
    };

    if (user) fetchTrouser();
  }, [id, user]);

    
    const trous = 'https://media.istockphoto.com/id/1294103843/photo/pants-isolated-on-white-background-hanged-trousers-chino-pants.jpg?s=612x612&w=0&k=20&c=kwyKjPzln8Tdc3TMKN9mOKDcgU0pZiPLz-bmk2s3ysU='

    const serviceStyle = {
          bg:'#fff',
          w:{base: '100%', md:'4xl'},
          maxW: {base: '100%', lg:'65%'},
          h:{base: 'lg', md:'lg', lg: 'lg'},
          border:{base: 'none', md: '2px solid #777'},
          justifyContent:'center',
          gap:{base: '.5rem', md:'2rem', lg: '1rem'},
          alignItems:'center',
          flexDirection : {base: 'column', md: 'row'},
          position:'relative',
          mt: {base: '0', md: '20px'},
          mb: '10px'
      }

      const inputStyle = {
          padding: {base: '5px', md:'5px'},
          width: {base:'100%', md:'100%'},
          mb: {base:'5px', md:'10px', lg:'15px'},
          borderRadius: '3px',
          border: '1px solid #ccc',
          outline: 'none', 
      }

    return (   
      <Box 
          w='100%'
          h='100%'
          display='flex'
          justifyContent='center'
          alignItems='center'
          >
        <Flex sx={serviceStyle}
          as={motion.div} initial={{opacity: 0, x:"-100%"}} 
          animate={{opacity: 1, x:0}} exit={{opacity: 0, x:"-100%"}}
          transition={{ type:"tween", ease: easeInOut}}>
            <Box w={{base:'80%', sm: '60%', md: '45%'}} h={{base: '2xl', md:'100%'}}
              display='flex' alignItems='center'>
                <Image src={trous} alt="shirt" 
                  w='100%'
                  h={{base: 'sm', sm: 'sm', md:"sm", lg: 'sm'}}
                  objectFit='contain'
                  border='1px solid #777'
                />
            </Box>
          
            <Box w={{base:'60%', md: '35%'}} h={{base:'30%', md: 'xs'}}
             overflow={{base: 'scroll', md: 'hidden'}}>
            <form onSubmit={handleSubmit} >
                <Box as='div'
                display={'flex'}
                flexDirection={{base: 'row', md: 'column'}} 
                w={{base: '100%', md: '100%'}}
                justifyContent='center'
                alignItems='center'
                flexWrap={{base: 'wrap', md: 'nowrap'}}
                >
                <Input sx={inputStyle} type="text" placeholder='length'
                  onChange={handleChange} name='length' value={trouser.length}
                />
                <Input sx={inputStyle} type="text" placeholder='ankle'
                  onChange={handleChange} name='ankle' value={trouser.ankle}
                />
                <Input sx={inputStyle} type="text" placeholder='waist'
                  onChange={handleChange} name='waist' value={trouser.waist}
                />
                <Input sx={inputStyle} type="text" placeholder='thigh'
                  onChange={handleChange} name='thigh' value={trouser.thigh}
                />
                <Button 
                    type='submit'
                    w={'100%'}
                    p='5px'
                    borderRadius='5px'
                    bg='coral'
                    color='#222'
                    cursor='pointer'
                    ml='2px'
                >Save</Button>
                </Box>
              </form>
            </Box>
          </Flex>
        </Box>

     );
}
 
export default EditTrouser;