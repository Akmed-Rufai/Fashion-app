import { Box, FormControl, Input, Button, Flex, Image, Textarea, Text, Select } from "@chakra-ui/react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { BiCameraOff } from "react-icons/bi";
import { SkirtForm, ShirtForm, NativeForm, SuitForm, TrouserForm } from "./forms";

const Uploads = ({error}) => {

  const [image, setImage] = useState('')
  const [priceRange, setPriceRange] = useState('')
  const [desc, setDesc] = useState('')
  const [show, setShow] = useState(true)
  const [fom, setFom] = useState(true)
  const [active, setActive] = useState('Shop')
  const [clothe, setClothe] = useState("");
  const [measurements, setMeasurements] = useState({});
  const admin = useSelector((state) => state.admin.admin);

const API_URL = import.meta.env.VITE_API_URL;
   const handleSwipe = ()=>{
        setShow(false)
        setActive('Fashion')
    }
    const handleShirt = ()=>{
        setShow(true)
        setActive('Shop')
    }

    const handmes =()=>{
      if(!clothe){
        alert('you have to select a clothe type')
        return;
      }else{
        setFom(!fom)
      }
    }


  function convertBase64 (e){
      const fileReader = new FileReader()
      fileReader.readAsDataURL(e.target.files[0])
      fileReader.onload = () =>{
        console.log(fileReader.result);
        setImage(fileReader.result)
      }
      fileReader.onerror = (error)=>{
        console.log(error);
      }
  }

  const handleSubmit = async(e) =>{
    e.preventDefault()

      if (admin.type === 'fashion') {
        alert('You are not allowed to post here.');
        return;
      }else{
       try{
          await fetch(`${API_URL}/api/upload`,{
            method: "POST",
            headers:{
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${admin.token}`
          },
            body: JSON.stringify({ image, priceRange, desc})
          }).then(()=> console.log('uploaded'))
          .then(()=> setImage(''), setDesc(''), setPriceRange(''))
       }
       catch(err){
          console.log('error' + err);
       }
      }
  }

  const handleSubmitFashion = async(e) =>{
    e.preventDefault()

      if (admin.type === 'business') {
        alert('You are not allowed to post here.');
        return;
      }else{
       try{
          await fetch(`${API_URL}/api/catupload`,{
            method: "POST",
            headers:{
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${admin.token}`
          },
            body: JSON.stringify({ image, priceRange, desc, clothe, measurements})
          }).then(()=> console.log('uploaded'))
          .then(()=> setImage(''), setDesc(''), setPriceRange(''), setMeasurements({}))
       }
       catch(err){
          console.log('error' + err);
       }
      }
  }

   const serviceStyle = {
        bg:'#fff',
        w:{base: '100%', md:'4xl'},
        maxW: {base: '100%', lg:'65%'},
        h:{base: 'lg', md:'lg', lg: 'lg'},
        border:{base: 'none', md: '2px solid #777'},
        justifyContent:'start',
        gap:{base: '.5rem', md:'2rem', lg: '1rem'},
        alignItems:'center',
        flexDirection : {base: 'column', md: 'row'},
        position:'relative',
        mt: {base: '0', md: '20px'},
        mb: '10px'
    }

    const inputStyle = {
        padding: {base: '5px', md:'5px'},
        width: '100%',
        mb: {base:'5px', md:'10px', lg:'15px'},
        borderRadius: '3px',
        border: '1px solid #ccc',
        outline: 'none', 
    }
  

    return ( 
        <Box w='100%'
        h='100%'
        display='flex'
        justifyContent='center'
        alignItems='center'
        >
          <Flex sx={serviceStyle}>
            <Box w={{base:'90%', sm: '80%', md: '55%'}} h={{base: '2xl', md:'100%'}}
                 display='flex' alignItems='center' justifyContent={'center'} bg='#f1f1f1'>
              {image === '' || image === null ? <BiCameraOff fontSize='90px'/>
               :<Image src={image} alt="" w='100%' h='100%' objectFit='cover'/>}
            </Box>
            <Box w={{base:'90%', sm: '80%', md: '35%'}} h={{base:'30%', md: 'xs'}}
             overflowY={{base: 'scroll', md: 'auto'}}>
            {show  ? (
            <form onSubmit={handleSubmit}>
              <Flex p={'15px 0'} bg={'#f3f3f3'} justifyContent={'space-around'}
                mb={'13px'}  w={'100%'}>
                <Text onClick={handleShirt}
                  opacity={active === "Shop" ? 1 : 0.5}
                  transition="opacity 0.3s ease"
                  _hover={{ opacity: 1 }}
                  cursor={'pointer'}
                 >Shop</Text>
                <Text onClick={handleSwipe}
                  opacity={active === "Fashion" ? 1 : 0.5}
                  transition="opacity 0.3s ease"
                  _hover={{ opacity: 1 }}
                  cursor={'pointer'}
                >Fashion</Text>
              </Flex>
              <FormControl>        
                  <Input 
                  type="file"
                  name="image"
                  accept=".jpeg, .png, .jpg"
                  sx={inputStyle}
                  onChange={convertBase64}
                  />
              </FormControl>
              <Textarea placeholder='description of design...'
               name="desc" sx={inputStyle} onChange={(e)=> setDesc(e.target.value)}
                 value={desc} ></Textarea>
              <Input type="number" name="price" sx={inputStyle}
                  onChange={(e)=> setPriceRange(e.target.value)} value={priceRange} 
                  placeholder="price range"/>
              <Button type='submit' w='100%'>Save</Button>
            </form>
            ): (
              <Box >
              <form onSubmit={handleSubmitFashion}>
              <Flex p={'15px 0'} bg={'#f3f3f3'} justifyContent={'space-around'}
                mb={'13px'}  w={'100%'}>
                <Text onClick={handleShirt}
                  opacity={active === "Shop" ? 1 : 0.5}
                  transition="opacity 0.3s ease"
                  _hover={{ opacity: 1 }}
                  cursor={'pointer'}
                 >Shop</Text>
                <Text onClick={handleSwipe}
                  opacity={active === "Fashion" ? 1 : 0.5}
                  transition="opacity 0.3s ease"
                  _hover={{ opacity: 1 }}
                  cursor={'pointer'}
                >Fashion</Text>
              </Flex>
              {fom ? (
                <>
              <FormControl>        
                  <Input 
                  type="file"
                  name="image"
                  accept=".jpeg, .png, .jpg"
                  sx={inputStyle}
                  onChange={convertBase64}
                  />
              </FormControl>
                <Select
                  sx={inputStyle} name="clothe" value={clothe} 
                  onChange={(e) => setClothe(e.target.value)}>
                      <option value="Select clothe">Select Clothe</option>
                      <option value="Skirt">Skirt</option>
                      <option value="Shirt">Shirt</option>
                      <option value="Native">Native</option>
                      <option value="Suit">Suit</option>
                      <option value="Trouser">Trouser</option>
                </Select>
              <Textarea placeholder='description of design...'
               name="desc"  sx={inputStyle} onChange={(e)=> setDesc(e.target.value)}
                 value={desc} ></Textarea>
              <Input type="number" name="price" sx={inputStyle}
                  onChange={(e)=> setPriceRange(e.target.value)} value={priceRange} 
                  placeholder="price range"/>
              <Text pt='0px' cursor={'pointer'} color={'red'} fontSize={'18px'} onClick={handmes}>Measurement</Text>
             </>
              ): (<Box sx={inputStyle}> 
                 {clothe === "Shirt" && 
                    <ShirtForm measurements={measurements} 
                    setMeasurements={setMeasurements} 
                    error={error}
                    inputStyle={{ width: '100%', marginBottom: '5px' }} 
                    showSelect={false} />}
                 {clothe === "Skirt" &&
                  <SkirtForm  measurements={measurements}
                    setMeasurements={setMeasurements}
                    inputStyle={{ width: '100%', marginBottom: '5px' }} 
                    error={error}
                    showSelect={false} />}
                 {clothe === "Native" &&
                  <NativeForm measurements={measurements}
                    setMeasurements={setMeasurements}
                    inputStyle={{ width: '100%', marginBottom: '5px' }} 
                    error={error}
                    showSelect={false}/>}
                 {clothe === "Suit" && 
                 <SuitForm measurements={measurements}
                    setMeasurements={setMeasurements}
                    inputStyle={{ width: '100%', marginBottom: '5px' }} 
                    error={error}
                    showSelect={false}/>}
                 {clothe === "Trouser" && 
                 <TrouserForm measurements={measurements}
                    setMeasurements={setMeasurements}
                    error={error}
                    inputStyle={{ width: '100%', marginBottom: '5px' }}  
                    showSelect={false}/>}
                  <Text p='10px' cursor={'pointer'} fontSize={'18px'} onClick={handmes}>Back</Text>
                 <Button type='submit' w='100%'>Save</Button>
              </Box>)}
            </form>
            </Box>
            )}
          </Box>
                  
          </Flex>
          
        </Box>
     );
}
 
export default Uploads;

