import { useState, useEffect} from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from "react-redux";
import { updateUpload, setCurrentUpload, updateFashionUpload } from "../../redux/uploadSlice";
import { Box, Flex, Input, Image, Button, FormControl, Textarea, Select, Text } from '@chakra-ui/react';
import { SkirtForm, ShirtForm, NativeForm, SuitForm, TrouserForm } from '../forms'
import { easeInOut, motion } from 'framer-motion'

const API_URL = import.meta.env.VITE_API_URL;

const AdminCatalog = () => {
   let navigate = useNavigate()
   const {id} = useParams()
   const dispatch = useDispatch();
   const { admin } = useSelector((state) => state.admin);
   const [fom, setFom] = useState(true)  
   const [clothe, setClothe] = useState("");
   const [measurements, setMeasurements] = useState({})
   const [error, setError] = useState(null);
   const { currentUpload, isLoading } = useSelector((state) => state.upload);


    const [upload, setUpload] = useState({
        image:"",
        desc:"",
        priceRange:"",
    })
    const [fashion, setFashion] = useState({
        image:"",
        desc:"",
        priceRange:"",
    })

    const handleSubmit = async (e) => {
    e.preventDefault();
    if (!admin) return;

    const resultAction = await dispatch(
      updateUpload({ id, upload, token: admin.token })
    );

    if (updateUpload.fulfilled.match(resultAction)) {
      navigate("/admin/admin");
    }
  };

  
    const handleSubmitFashion = async (e) => {
    e.preventDefault();
    if (!admin) return;

    const resultAction = await dispatch(
    updateFashionUpload({ id, upload: fashion, measurements, token: admin.token })
    );

    if (updateFashionUpload.fulfilled.match(resultAction)) {
      navigate("/admin/admin");
    }
  };


     const handleChange = (e)=>{
       setUpload({...upload, [e.target.name]:e.target.value})
    }
     const handleChangeFs = (e)=>{  
       setFashion({...fashion, [e.target.name]:e.target.value})
    }
    useEffect(() => {
    const fetchShirt = async () => {
      const response = await fetch(`${API_URL}/api/upload/${id}`, {
        headers: {
          'Authorization': `Bearer ${admin?.token}`
        }
      });

      const data = await response.json();

      if (response.ok) {
        setUpload({
          image: data.image || "",
          desc: data.desc || "",
          priceRange: data.priceRange || "",
        });
        dispatch(setCurrentUpload(data))
      } else {
        console.error("Failed to fetch shirt data:", data);
      }
    };
    const fetchfashion = async () => {
      const response = await fetch(`${API_URL}/api/catupload/${id}`, {
        headers: {
          'Authorization': `Bearer ${admin?.token}`
        }
      });

      const data = await response.json();
      console.log(data);
      

      if (response.ok) {
        setFashion({
          image: data.image || "",
          desc: data.desc || "",
          priceRange: data.priceRange || "",
          measurements: data.measurements || {}
        });
        setClothe(data.fashionModelType || "");
        setMeasurements(data.fashionModelId || {});;
        dispatch(setCurrentUpload(data))
        setError(null)
      } else {
        console.error("Failed to fetch shirt data:", data);
        setError(data.error)
      }
    };

    if (admin.type==='business'){
      fetchShirt();
    }else if(admin.type === 'fashion'){
      fetchfashion()
    } 
    }, [id, admin, dispatch]);

    const handmes =()=>{
      if(!clothe){
        alert('you have to select a clothe type')
        return;
      }else{
        setFom(!fom)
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

    function convertBase64(e) {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = () => {
        if (admin.type === "business") {
          // business upload
          setUpload(prev => ({
            ...prev,
            image: reader.result
          }));
        } else {
          // fashion catalog upload
          setFashion(prev => ({
            ...prev,
            image: reader.result
          }));
        }
      };

      reader.onerror = (error) => {
        console.error("File reading error:", error);
      };
    }

 

    return(
        <Box
        w='100%'
        h='100%'
        display='flex'
        justifyContent='center'
        alignItems='center'
        >
          <Flex sx={serviceStyle}>
            {admin.type ==='business' ? (<>
            <Box w={{base:'90%', sm: '80%', md: '55%'}} h={{base: '2xl', md:'100%'}}
                 display='flex' alignItems='center' justifyContent={'center'} bg='#f1f1f1'>
              <Image src={upload.image} alt="" w='100%' h='100%' objectFit='cover'/>
            </Box>
            <Box w={{base:'90%', sm: '80%', md: '35%'}} h={{base:'30%', md: 'xs'}}
             overflowY={{base: 'scroll', md: 'auto'}}>
            <form onSubmit={handleSubmit}>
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
               name="desc"  sx={inputStyle} onChange={handleChange}
                 value={upload.desc} ></Textarea>
              <Input type="number" name="priceRange"  sx={inputStyle}
                  onChange={handleChange} value={upload.priceRange} 
                  placeholder="price range"/>
              <Button type='submit' w='100%'>Submit</Button>
            </form>
          </Box>
          </>
          ): (
            <>
            <Box w={{base:'90%', sm: '80%', md: '55%'}} h={{base: '2xl', md:'100%'}}
               display='flex' alignItems='center' justifyContent={'center'} bg='#f1f1f1'>
              <Image src={fashion.image} alt="" w='100%' h='100%' objectFit='cover'/>
            </Box>
              <form onSubmit={handleSubmitFashion} >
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
               name="desc"  sx={inputStyle} onChange={handleChangeFs}
                 value={fashion.desc} ></Textarea>
              <Input type="number" name="price" sx={inputStyle}
                  onChange={handleChangeFs} value={fashion.priceRange} 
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
            </>
          )}
          </Flex>
        </Box>
    );

}

export default AdminCatalog;