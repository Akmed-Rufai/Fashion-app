import { useState } from 'react'
import {useNavigate, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux';
import { addSuit } from '../redux/clothingSlice'; 
import { Flex, Image, Box, Button } from '@chakra-ui/react'
import { easeInOut, motion } from 'framer-motion'
import { SuitForm } from '../components/forms'

const API_URL = import.meta.env.VITE_API_URL;

const Suit= () => {
    const[measurements, setMeasurements] = useState(
    { 
        length: '', 
        waist: '', 
        should: '' ,
        body: '',
        shirtlength: '', 
        hand: '', 
        trouserlength: '' ,
        neck: ''
    });
    const [error, setError] = useState(null)
    const [clothe, setClothe] = useState('Suit')
    const [emptyFields, setEmptyFields] = useState([])
    const [active, setActive] = useState("Suit");
    const [show, setShow] = useState(true)
    const [form, setForm] = useState(true)

    const user = useSelector((state) => state.auth.user);
    const dispatch = useDispatch();
    const navigate = useNavigate()

    const shirt1 = 'https://media.istockphoto.com/id/1277990778/photo/womens-black-jacket-front-view.jpg?s=612x612&w=0&k=20&c=4JfrkeGmQ-BZ6fvgXQCMaC1ix7xGvxGcTpAByjPcGCA='
    const shirt2 = 'https://media.istockphoto.com/id/1440042031/photo/fashionable-gray-pants-isolated-in-white-background-invisible-mannequin.jpg?s=612x612&w=0&k=20&c=UEG4YZYsEsF-PIQUkJiFZfZTOAdRtpKmyvWx3su9KyI='
    
    const [image, setImage] = useState(shirt1)

    const handleSwipe = ()=>{
        setShow(false)
        setImage(shirt2)
        setForm(false)
        setActive('Trouser')
    }
    const handleShirt = ()=>{
        setShow(true)
        setImage(shirt1)
        setForm(true)
        setActive('Suit')
    }

    
    const handleSubmit = async(e)=>{
        e.preventDefault()

        if(!user){
            return
        }

        const payLoad = {clothe, measurements} 

        const response = await fetch(`${API_URL}/api/suit`, {
            method: 'POST',
            body: JSON.stringify(payLoad),
            headers:{
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.token}`
            }
        })

        const json = await response.json()

        if(!response.ok){
            setError(json.error)
        }

        if(response.ok){
            setMeasurements({
                length: '', 
                waist: '', 
                should: '' ,
                body: '',
                shirtlength: '', 
                hand: '', 
                trouserlength: '' ,
                neck: '', 
                })
            dispatch(addSuit(json));
            setClothe('')
            setError(null)
            console.log('new data added')
            navigate('/userprofile')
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
            <Image src={image} alt=""
            w='100%'
            h={{base: 'sm', sm: 'sm', md:"sm", lg: 'sm'}}
            objectFit='contain'
            border='1px solid #777' 
            />
        </Box>
        <Box w={{base:'60%', md: '35%'}} h={{base:'30%', md: 'xs'}}
             overflow={{base: 'scroll', md: 'hidden'}}>
         <form onSubmit={handleSubmit} value={form}>
            <SuitForm measurements={measurements} setMeasurements={setMeasurements}
               emptyFields={emptyFields}clothe={clothe} setClothe={setClothe}
                handleSelectChange={handleSelectChange} inputStyle={inputStyle}
                handleSubmit={handleSubmit} handleShirt={handleShirt}
                error={error} active={active}  show={show} 
                handleSwipe={handleSwipe} showSelect={true} 
              />
              {!show &&
                <Button type='submit'
                w={'100%'}
                p='5px'
                borderRadius='5px'
                bg='coral'
                color='#222'
                cursor='pointer'
                >Save</Button> }
        </form>
        </Box>
      </Flex>
    </Box>
     );
}
 
export default Suit;