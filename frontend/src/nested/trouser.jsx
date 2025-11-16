import { useState, useMemo, useCallback, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addTrouser } from '../redux/clothingSlice'; 
import { Flex, Image,Box, Button } from '@chakra-ui/react'
import { easeInOut, motion } from 'framer-motion'
import { TrouserForm } from "../components/forms";

const API_URL = import.meta.env.VITE_API_URL;

const Trouser = () => {
    const [measurements, setMeasurements] = useState(
        { length: '', waist: '', thigh: '', ankle: '' });
    const [error, setError] = useState(null)
    const [clothe, setClothe] = useState('Trouser')
    const [emptyFields, setEmptyFields] = useState([])
    const [curr, setCurr] = useState(0)
    

    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate()

    const handleSubmit = async(e)=>{
        e.preventDefault()

        if(!user){
            return
        }

        const payLoad = {measurements, clothe }
        const response = await fetch(`${API_URL}/api/trouser`, {
            method: 'POST',
            body: JSON.stringify(payLoad),
            headers:{
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.token}`
            }
        })

        const json = await response.json()

        if(!response){
            setError(json.error)
            setEmptyFields(json.emptyFields)
        }

        if(response.ok){
              setMeasurements({
                 length: '', waist: '', ankle: '', thigh: '' 
            })
            dispatch(addTrouser(json))
            setClothe('')
            setError(null)
            setEmptyFields([])
            navigate('/userprofile')
            console.log('new data added')
        }
    }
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

        const shirt1 = 'https://media.istockphoto.com/id/106387376/photo/clothes.jpg?s=612x612&w=0&k=20&c=l_Gt0kB5vthaSnI8nvI6tcsjFdtJmc8flyuN7HEjNAE='
        const shirt2 = 'https://media.istockphoto.com/id/1294103843/photo/pants-isolated-on-white-background-hanged-trousers-chino-pants.jpg?s=612x612&w=0&k=20&c=kwyKjPzln8Tdc3TMKN9mOKDcgU0pZiPLz-bmk2s3ysU='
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
        } else if (selectedClothe === "Suits") {
            navigate('/service/suit');
        } else if (selectedClothe === "Trouser") {
            navigate('/service/trouser');
        }
    };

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
                <Image src={howSlide[curr]} alt=""
                 w='100%'
                 h={{base: 'sm', sm: 'sm', md:"sm", lg: 'sm'}}
                 objectFit='contain'
                 border='1px solid #777'/>
            </Box>
            <Box w={{base:'60%', md: '35%'}} h={{base:'30%', md: 'xs'}}
             overflow={{base: 'scroll', md: 'hidden'}}>
                <form  onSubmit={handleSubmit}>
                  <TrouserForm measurements={measurements} emptyFields={emptyFields} 
                    setMeasurements={setMeasurements} clothe={clothe} 
                    handleSelectChange={handleSelectChange} inputStyle={inputStyle}
                     error={error} showSelect={true} 
                   />
                    <Button type='submit'
                    w={'100%'}
                    p='5px'
                    borderRadius='5px'
                    bg='coral'
                    color='#222'
                    cursor='pointer'
                    >Save</Button>
                </form>
            </Box>
    </Flex>
</Box>
     );
}
 
export default Trouser;