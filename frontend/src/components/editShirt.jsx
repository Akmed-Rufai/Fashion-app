import { useState, useEffect} from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Flex, Input, Image, Button } from '@chakra-ui/react';
import { easeInOut, motion } from 'framer-motion'
import { editContext } from '../redux/appSlice';
import { useDispatch, useSelector } from 'react-redux';

const API_URL = import.meta.env.VITE_API_URL;

const Edit = () => {
   let navigate = useNavigate()
   const {id} = useParams()
   const dispatch = useDispatch();

   const { user } = useSelector((state) => state.auth);

    const [shirt, setShirt] = useState({
        hand:"",
        neck:"",
        should:"",
        body:""
    })

    const handleSubmit = async(e)=>{
        e.preventDefault()

        if(!user){
            return
        }


    const response = await fetch(`${API_URL}/api/shirt/${id}`, {
        method: 'PUT',
        headers:{
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.token}`
        }, 
        body: JSON.stringify(shirt)
    })

    const json = await response.json()

        if(response.ok){
            dispatch(editContext(json));
            navigate('/userprofile')
        }
        
        }

     const handleChange = (e)=>{
       setShirt({...shirt, [e.target.name]:e.target.value})
    }
         useEffect(() => {
    const fetchShirt = async () => {
      const response = await fetch(`${API_URL}/api/shirt/${id}`, {
        headers: {
          'Authorization': `Bearer ${user?.token}`
        }
      });

      const json = await response.json();

      if (response.ok) {
        setShirt({
          hand: json.hand || "",
          neck: json.neck || "",
          should: json.should || "",
          body: json.body || ""
        });
      } else {
        console.error("Failed to fetch shirt data:", json);
      }
    };

    if (user) fetchShirt();
  }, [id, user]);

    const shirt1 = 'https://media.istockphoto.com/id/488160041/photo/mens-shirt.jpg?s=1024x1024&w=is&k=20&c=2tjFfoJUKw9x-JG1kJEPK8bEA5QGtXEvfT6zqY7KjlY=' 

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
                <Image src={shirt1} alt="shirt" 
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
                <Input sx={inputStyle} type="text" placeholder='hand'
                  onChange={handleChange} name='hand' value={shirt.hand}
                />
                <Input sx={inputStyle} type="text" placeholder='neck'
                  onChange={handleChange} name='neck' value={shirt.neck}
                />
                <Input sx={inputStyle} type="text" placeholder='shoulder'
                  onChange={handleChange} name='should' value={shirt.should}
                />
                <Input sx={inputStyle} type="text" placeholder='body'
                  onChange={handleChange} name='body' value={shirt.body}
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
 
export default Edit;