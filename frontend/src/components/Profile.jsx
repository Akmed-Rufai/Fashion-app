import { Box, Heading, Text, Image, Textarea } from "@chakra-ui/react";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { BiCameraOff } from "react-icons/bi";

const Profile = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const admin = useSelector((state) => state.admin.admin);
  const [image, setImage] = useState('')

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const getAdmin = async () => {
      try {
        const res = await fetch(`${API_URL}/api/admin/one`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${admin?.token}`,
          }
        });

        const json = await res.json();

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        if(res.ok){
            setData(json);
            setError(null)
            console.log(data)
        }
        
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      }
    };

    if (admin) {
      getAdmin();
    }
  }, [admin]);

  return (
    <Box
      w="100%"
      h="100vh"
      display="flex"
      flexDir="column"
      justifyContent="flex-start"
      alignItems="flex-start"
      ml={'200px'}
      gap="30px"
    >
      <Heading as='h4' fontSize='2xl' fontWeight={'semibold'}>Profile</Heading>

      {error && <Text color="red.400">Error: {error}</Text>}

      {data ? (
        <Box display='flex' justifyContent={'center'} gap={'2rem'}>
          <Box h='200px' w='200px' borderRadius={'4px'} display='flex' justifyContent='center' alignItems='center' bg='#f1f1f1'>
              {image === '' || image === null ? <BiCameraOff fontSize='50px'/>
              :<Image src={image} alt=""  objectFit='cover'/>}
          </Box>
        <Box>
          <Text fontSize="lg">Username: <span style={{display: 'block', fontWeight: 'bold'}}>{data.username}</span></Text>
          <Text fontSize="lg">Bio: <span style={{display: 'block', fontWeight: 'bold'}}>{data.bio}</span></Text>
          <Text fontSize="lg">Address: <span style={{display: 'block', fontWeight: 'bold'}}>{data.address}</span></Text>
          <Text fontSize="lg">Tel: <span style={{display: 'block', fontWeight: 'bold'}}>{data.tel}</span></Text>
        </Box>
        </Box>
      ) : (
        <Text color="gray.500">Loading admin data...</Text>
      )}
    </Box>
  );
};

export default Profile;
