import { useDispatch, useSelector } from "react-redux";
import { fetchAllClothing } from "../redux/clothingSlice";
import DataDetail from "../details/detailPage";
import DataDetailOne from "../details/detailSkirt";
import DataDetailThree from '../details/detailTrouser'
import { motion } from "framer-motion";
import { Grid, GridItem, SimpleGrid, Spinner } from "@chakra-ui/react";
import Service from "./Service";
import { useEffect } from "react";

export default function UserProfile () {
  const { shirt, skirt, trouser, suit, native, isLoading, error } = useSelector(
    (state) => state.clothing
  );
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

    useEffect(() => {
    if (user?.token) dispatch(fetchAllClothing(user.token));
  }, [dispatch, user]);

  if (isLoading)
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <Spinner size="xl" color="red.400" />
      </div>
    );
  if (error) return <div>Error: {error}</div>;

return ( 
    <Grid as={motion.div} minH='98vh'
        templateColumns={'repeat(7, 1fr)'}
        templateRows={'repeat(8, 1fr)'}
        w={'92%'} mx={'auto'} pt={'20px'}>
        <GridItem
            as='aside'
            colSpan={{base: 7, md: 1}}>
            <Service/>
        </GridItem>
        <GridItem colSpan={{base: 7, md:6}}
         pt={{base: '0', sm: '10px', md: '0'}}
         gridColumn= {{base: '1 / 8', md: ' 1 / 8'}}
         gridRow= {{base: '1 / 9',  md: ' 1 / 9'}} 
         >
            <SimpleGrid spacing={3} 
             p={{base: '15px 15px 10px', sm: '5px 15px 10px', md: '10px 30px 10px 10px'}}
             minChildWidth={{base: '230px', sm: '270px'}}
             >
            {shirt.map((dat) => (
              <DataDetail dat={dat} key={dat._id} />
            ))}
            {skirt.map((dat) => (
              <DataDetailOne dat={dat} key={dat._id} />
            ))}
            {trouser.map((dat) => (
              <DataDetailThree dat={dat} key={dat._id} />
            ))}
            </SimpleGrid>
        </GridItem>
    </Grid>    
     );
}
