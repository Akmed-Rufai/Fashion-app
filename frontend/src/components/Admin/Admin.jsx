// src/pages/Admin/Admin.jsx
import { useEffect } from "react";
import { Box, Flex, Grid, GridItem, Image, Text, Input, Button, Spinner } from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchUploads,
  deleteUpload,
  setSearch,
  loadMore,
} from "../../redux/catalogSlice";

const Admin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const admin  = useSelector((state) => state.admin.admin);
  const { items: pic, search, visible, loading } = useSelector((state) => state.catalog);

   const imgHover = {
    w: "100%",
    h: { base: "250px", sm: "300px", md: "320px", lg: "300px" },
    borderRadius: "8px 8px 0 0",
    objectFit: "cover",
    transition: "all .3s ease",
    _hover: { transform: "scale(1.02)" },
  };

  useEffect(() => {
   if (admin?.token && admin?.type) {
      dispatch(fetchUploads({ token: admin.token, type: admin.type }));
    }
  }, [admin, dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteUpload({ 
      id: id, 
      token: admin.token, 
      type: admin.type 
    }));
  };

  const filteredImg = pic
    .filter((p) => p.desc.toLowerCase().includes(search.toLowerCase()))
    .slice(0, visible);

  return (
      <Box
       w='100%'
       minH="90vh"
       px={{ base: 4, md: 8, lg: 12 }}>
      <Flex pt="10px" color="#444" w="100%" alignItems="center">
        <Box display="flex" alignItems="center" mb={'10px'}>
          <Text fontSize="22px">Catalogue</Text>
          <Input
            w="250px"
            placeholder="search"
            onChange={(e) => dispatch(setSearch(e.target.value))}
          />
        </Box>
      </Flex>
      
    {loading ? (
      <Flex justify="center" align="center" minH="60vh">
        <Spinner size="xl" color="red.400" />
      </Flex>
    ) : (
      <Grid
        templateColumns={{
          base: "repeat(1, 1fr)",
          sm: "repeat(2, 1fr)",
          md: "repeat(3, 1fr)",
          lg: "repeat(4, 1fr)",
        }}
        gap={6}
        justifyItems="center"
        alignItems="start"
      >
      {filteredImg.length === 0 ? (
        <Box mt="50px" textAlign="center" w="100%">
          No records found
        </Box>
        ) : (
      filteredImg.map((p, i) => (
        <GridItem
          key={i}
          w="100%"
          maxW={{ base: "100%", sm: "250px", md: "280px", lg: "300px" }}>
          <Box
            role="group" 
            border="1px solid #ddd"
            borderRadius="8px"
            overflow="hidden"
            position="relative"
            transition="transform .4s ease"
            _hover={{ boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }} >
            <Image
              src={p.image} 
              alt={p.desc} 
              sx={imgHover}
              _groupHover={{ transform: "scale(1.05)" }}
              onClick={() => navigate(`/admin/admincatalog/${p._id}`)} />
            <Box
              bg="#ffffffcc"
              p="12px 10px"
              display="flex"
              justifyContent="flex-end"
              alignItems="center"
              borderRadius="0 0 5px 5px"
              _variant='unstyled'>
              <Button
                bg="red.300"
                color="#fff"
                onClick={() => handleDelete(p._id)}>
                Delete
              </Button>
            </Box>
          </Box>
        </GridItem>
          ))
       )}
          
      {visible < pic.length && (
        <GridItem colSpan={{ base: 1, sm: 2, md: 3, lg: 4 }} textAlign="center">
          <Button
            onClick={handleLoadMore}
            mt={6}
            colorScheme="teal"
            data-aos="fade-up"
          >
            Load More
          </Button>
        </GridItem>
          )}
        </Grid>
      )}
          
    {visible < pic.length && (
      <Button
        w="200px"
        m="20px auto"
        display="block"
        onClick={() => dispatch(loadMore())}
      >
        Load
      </Button>
    )}
    </Box>
  );
};

export default Admin;
