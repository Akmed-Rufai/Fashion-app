import { Link } from "react-router-dom";
import { Box, List, ListItem, Flex, Text, background } from "@chakra-ui/react";


  const lisStyles = {
        fontSize: {base: '14px', lg: '16px'},
        color: '#7a5c34',
        _hover: {
          color: "red",
          transform: "scale(1.1)",
         },
    }

const SideBar = ({ click, clic, setClick, setClic }) => {
  return (
  <Box
      position={{ base: "absolute", md: "fixed" }}
      top={{ base: click || clic? "70px" : "-100%", md: "0" }}
      left="0"
      w={{ base: "100%", md: click || clic? "200px" : "80px" }}
      h={{ base: click || clic ? "70px" : "0", md: "100%" }}
      bg="#f8f9fa"
      overflow="hidden"
      opacity={{base: click || clic ? '1': '0', md:'1'}}
      transition="top 0.5s ease-out, height 0.5s ease-out, width 0.5s ease-out, opacity .5s ease-out"
      display="flex"
      flexDirection={{ base: "row", md: "column" }}
      justifyContent={{ base: "flex-start", md: "start" }}
      alignItems="center"
      p={{ base: 4, md: "70px 10px 0" }}
      boxShadow={{base:'lg', md:'2xl'}}
      zIndex="999"
    >
      {(click || clic) && (
        <Text
          onClick={() => {
            click ? setClick(false) : setClic(false);
          }}
          position={'absolute'}
          top={{ base: '13px', md: '20px' }}
          left={{ base: '20px', md: '150px' }}
          color={'#7a5c34'}
          fontSize="30px"
          fontWeight="bold"
          zIndex="99"
          cursor={'pointer'}
        >
          X
        </Text>
      )}

      <List
        as="ul"
        display={{ base: "flex", md: "block" }}
        alignItems="center"
        w={'100%'}
        justifyContent={{base:'space-around', md:'center'}}
        flexWrap={{ base: "wrap", sm: "nowrap" }}
        gap={{ base: "10px", sm: "1.3rem", lg: "3rem" }}
        px={{base:'50px', md:'0'}}
      >
        <ListItem mt={{ base: "0", md: "30px" }} >
          <Link to="/service/shirt"> 
            <Flex align="center" gap="10px" sx={lisStyles}>
              <i className="fa-solid fa-shirt fa-2x"></i>
              {(click || clic) && <Text display={{ base: "none", md: "block" }}>shirt</Text>}
            </Flex>
          </Link>
        </ListItem>

        <ListItem mt={{ base: "0", md: "30px" }} pl={'5px'}>
          <Link to="/service/suits">
            <Flex align="center" gap="10px" sx={lisStyles}>
              <i className="fa-solid fa-user-tie fa-2x"></i>
              {(click || clic) && <Text display={{ base: "none", md: "block" }}>suit</Text>}
            </Flex>
          </Link>
        </ListItem>

        <ListItem mt={{ base: "0", md: "30px" }} pl={'5px'}>
          <Link to="/service/skirts">
            <Flex align="center" gap="10px" sx={lisStyles}>
              <i className="fa-solid fa-person-dress fa-2x"></i>
              {(click || clic) && <Text display={{ base: "none", md: "block" }}>skirt</Text>}
            </Flex>
          </Link>
        </ListItem>


        <ListItem mt={{ base: "0", md: "30px" }}>
          <Link to="/service/native">
            <Flex align="center" gap="10px" pl={'5px'}  sx={lisStyles}>
              <i className="fa-solid fa-person-half-dress fa-2x"></i>
              {(click || clic) && <Text display={{ base: "none", md: "block" }}>native</Text>}
            </Flex>
          </Link>
        </ListItem>

        <ListItem mt={{ base: "0", md: "30px" }}>
          <Link to="/service/trouser">
            <Flex align="center" gap="10px"  pl={'5px'} sx={lisStyles}>
              <i className="fa-solid fa-person fa-2x"></i>
              {(click || clic) && <Text display={{ base: "none", md: "block" }}>trouser</Text>}
            </Flex>
          </Link>
        </ListItem>
      </List>
    </Box>
  );
};

export default SideBar;
