import { useState, useEffect, useCallback, useMemo } from 'react'
import {useNavigate} from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux';
import { addShirt } from '../redux/clothingSlice'; 
import {ShirtForm} from '../components/forms'
import { easeInOut, motion } from 'framer-motion'
import { Box, Image, Flex, Button } from '@chakra-ui/react'

const API_URL = import.meta.env.VITE_API_URL;

const Shirt= () => {
    const [measurements, setMeasurements] = useState(
        { hand: '', neck: '', should: '', body: '' });
    const [error, setError] = useState(null)
    const [emptyFields, setEmptyFields] = useState([])
    const [clothe, setClothe] = useState('Shirt')
    const [curr, setCurr] = useState(0)
    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate()


    const handleSubmit = async(e)=>{
        e.preventDefault()

        if(!user){
            setError('You must be logged in')
            return
        }    
    
        const payLoad = {measurements, clothe } 

        const response = await fetch(`${API_URL}/api/shirt`, {
            method: 'POST',
            body: JSON.stringify(payLoad),
            headers:{
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.token}`
            }
        })

        const data = await response.json()

        if(!response.ok){
            setError(data.error)
            setEmptyFields(data.emptyFields)
        }

        if(response.ok){
            setMeasurements({
                 hand: '', neck: '', should: '', body: '' 
            })
            dispatch(addShirt(json));
            setClothe('')
            setError(null)
            setEmptyFields([])
            console.log('new data added')
            navigate('/userprofile')
        }
    }

    const handleSelectChange = (e) => {
        const selectedClothe = e.target.value;
        setClothe(selectedClothe);
        // Navigate to different pages based on selected option
        if (selectedClothe === "Skirt") {
            navigate('/service/skirts');
        } else if (selectedClothe === "Shirt") {
            navigate('/service/shirt');
        } else if (selectedClothe === "Native") {
            navigate('/service/native');
        } else if (selectedClothe === "Suit") {
            navigate('/service/suits');
        } else if (selectedClothe === "Trouser") {
            navigate('/service/trouser');
        }
    };
    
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

    const shirt1 = 'https://media.istockphoto.com/id/488160041/photo/mens-shirt.jpg?s=1024x1024&w=is&k=20&c=2tjFfoJUKw9x-JG1kJEPK8bEA5QGtXEvfT6zqY7KjlY=' 
    const shirt2 = 'https://media.istockphoto.com/id/824820496/photo/sea-color-jade-elegant-office-business-woman-shirt-with-a-collar-isolated.jpg?s=612x612&w=0&k=20&c=lDW-GwBDm0ujVRwuXzxJBEOgoNI3DJGRKCt9Q6sbAbY='

    const howSlide = useMemo(()=> [
        shirt1,
        shirt2
    ], [])

    const next = useCallback(()=>{
         setCurr(()=> (curr ===  howSlide.length - 1 ? 0 : curr + 1 ))   
    }, [howSlide, setCurr, curr])

    useEffect(()=>{
        const slideInt = setInterval(next, 3000)
        return () => clearInterval(slideInt)
      }, [next])

     return (
        <Box 
        w='100%'
        h={{base: 'auto', md: '100%'}}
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
                <Image src={howSlide[curr]} alt="shirt" 
                 w='100%'
                 h={{base: 'sm', sm: 'sm', md:"sm", lg: 'sm'}}
                 objectFit='contain'
                 border='1px solid #777'
                />
            </Box>
          
            <Box w={{base:'60%', md: '35%'}} h={{base:'30%', md: 'xs'}}
             overflow={{base: 'scroll', md: 'hidden'}}>
            <form action="" onSubmit={handleSubmit}>
            <ShirtForm measurements={measurements} setMeasurements={setMeasurements}
                 emptyFields={emptyFields} clothe={clothe} setClothe={setClothe}
                handleSelectChange={handleSelectChange} inputStyle={inputStyle}
                 error={error} showSelect={true}  />
                        
                <Button 
                    type='submit'
                    w={'100%'}
                    p='5px'
                    borderRadius='5px'
                    bg='coral'
                    color='#222'
                    cursor='pointer'
                >Save
                </Button>
                </form>
            </Box>
        </Flex>
        </Box>
     );
}

 
export default Shirt;