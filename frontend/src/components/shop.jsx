import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Grid,
  GridItem,
  Image,
  Text,
  Flex,
  Input,
  RadioGroup,
  Radio,
  Stack,
  Button,
  HStack,
  Tooltip,
  IconButton,
  Spinner
} from "@chakra-ui/react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useSelector } from "react-redux";
import { DrawerExa } from "./draw";
import Cart from "../components/cart";


const API_URL = import.meta.env.VITE_API_URL;

const Shop = ({ closeCart, isCartOpen}) => {
  const [pic, setPic] = useState([]);
  const [search, setSearch] = useState("");
  const [drop, setDrop] = useState(false);
  const [visible, setVisible] = useState(8);
  const [isLoading, setIsLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [warning, setWarning] = useState(false);
  const [notUserWarning, setNotUserWarning] = useState(false);

  const user = useSelector((state) => state.auth.user);
  const admin = useSelector((state) => state.admin.admin);
  const token = admin?.token || user?.token || null;
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      if (!token) return;
      try {
        const res = await fetch(`${API_URL}/api/upload`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (res.ok) {
          setPic(data);
          setIsLoading(false);
          console.log(data);
          
        }
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    if (token) fetchData();
    AOS.init();
  }, [token]);

  // --- LIKE & UNLIKE HANDLERS ---
  const likes = async (id) => {
     if (!user) {
      setNotUserWarning(true);
      setTimeout(() => setNotUserWarning(false), 2000);
      return;
    }
    try {
      if (!user) throw new Error("User not available");
      const res = await fetch(`${API_URL}/api/likes`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (res.ok) {
        setPic((prev) => prev.map((p) => (p._id === data._id ? data : p)));
      }
    } catch (err) {
      console.error("Error liking:", err);
    }
  };

  const unlikes = async (id) => {
     if (!user) {
      setNotUserWarning(true);
      setTimeout(() => setNotUserWarning(false), 2000);
      return;
     }
    try {
      if (!user) throw new Error("User not available");
      const res = await fetch(`${API_URL}/api/unlikes`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (res.ok) {
        setPic((prev) => prev.map((p) => (p._id === data._id ? data : p)));
      }
    } catch (err) {
      console.error("Error unliking:", err);
    }
  };

  // --- CART HANDLERS ---
  const addToCart = (id) => {
    const selectedItem = pic.find((p) => p._id === id);
    if (!selectedItem) return;

    const isInCart = cart.some((item) => item._id === id);
    if (isInCart) {
      setWarning(true);
      setTimeout(() => setWarning(false), 2000);
      return;
    }

    setCart((prev) => [...prev, { ...selectedItem, cartItemId: id }]);
  };

  const removeCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id));
  };

  // --- LOAD MORE ---
  const handleLoadMore = () => setVisible((prev) => prev + 8);

  // --- IMAGE STYLES ---
  const imgHover = {
    w: "100%",
    h: { base: "250px", sm: "300px", md: "320px", lg: "300px" },
    borderRadius: "8px 8px 0 0",
    objectFit: "cover",
    transition: "all .3s ease",
    _hover: { transform: "scale(1.02)" },
  };

  // --- FILTERED DATA ---
  const filteredImg = pic
    .slice(0, visible)
    .filter((p) => p.desc.toLowerCase().includes(search.toLowerCase()));

  return (
    <Box minH="100vh" bg="#fafafa" px={{ base: 4, md: 8, lg: 12 }} py={6}>
      {/* HEADER */}
      <Flex
        w="100%"
        justify="space-between"
        align="center"
        mb={4}
        flexWrap="wrap"
      >
        <Flex align="center">
          <Box display="flex" alignItems="center" gap={4}>
            <Text fontSize="2xl" fontWeight="bold">
              Store
            </Text>
            <Input
              w="200px"
              placeholder="Search"
              onChange={(e) => setSearch(e.target.value)}
            />

          </Box>
        </Flex>
         
        <Box display="flex" alignItems="center" position="relative" gap={2}>
          {drop && (
            <RadioGroup
              position="absolute"
              bg="whitesmoke"
              right="0"
              top="50px"
              p="20px"
              w="200px"
              zIndex="300"
            >
              <Stack direction="column">
                <Radio value="1">Tailors</Radio>
                <Radio value="2">Price</Radio>
                <Radio value="3">Clothe</Radio>
              </Stack>
            </RadioGroup>
          )}
          <Text color="red" fontWeight="bold">
            {cart.length}
          </Text>
        </Box>
      </Flex>

      {/* GRID SECTION */}
      {isLoading ? (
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
          gap={{base: 3, lg:6}}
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
                maxW={{ base: "100%", sm: "250px", md: "280px", lg: "300px" }}
              >
                <Box
                  role="group" 
                  border="1px solid #ddd"
                  borderRadius="8px"
                  overflow="hidden"
                  position="relative"
                  transition="transform .4s ease"
                  _hover={{ boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}
                  
                >
                  <Image
                   src={p.image} 
                   alt={p.desc} 
                   sx={imgHover}
                   loading="lazy"
                   _groupHover={{ transform: "scale(1.05)" }}
                   onClick={() => addToCart(p._id)} />
                  <Flex
                    bg="#ffffffcc"
                    p="10px"
                    justify="space-between"
                    align="center"
                  >
                    <Text fontWeight="700">{p.admin_id.username}</Text>
                    <Text fontWeight="700">${p.priceRange}</Text>
                  </Flex>

                  <Box
                    position="absolute"
                    bottom="0"
                    left="0"
                    w="100%"
                    opacity="0"
                    bg="wheat"
                    transform="translateY(100%)"
                    p="12px"
                    display='flex'
                    justifyContent='center'
                    gap='20px'
                    transition="opacity .4s ease"
                    _groupHover={{
                    transform: "translateY(0)",
                    opacity: 1,
                    }}
                   >
                   
                  <HStack justify="center" spacing={4}>
                  <Tooltip label="Comments" hasArrow>
                    <i
                      className="fas fa-comment"
                      onClick={() => navigate(`/comments/${p._id}`)}
                      style={{color: 'red', cursor: "pointer", fontSize: "17px",}}
                      >
                      {p.comment.length}
                    </i>
                  </Tooltip>
                  <Tooltip label="Like" hasArrow>
                    <i
                      className="fas fa-thumbs-up"
                      onClick={() => likes(p._id)}
                      style={{color: 'red', cursor: "pointer", fontSize: "17px",}}
                      >
                        {p.likes.length}
                    </i>
                  </Tooltip>
                  <Tooltip label="Unlike" hasArrow>
                    <i
                      className="fas fa-thumbs-down"
                       onClick={() => unlikes(p._id)}
                      style={{color: 'red', cursor: "pointer", fontSize: "17px",}}
                      >
                    </i>
                  </Tooltip>
                </HStack>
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

      {/* CART */}
      {isCartOpen && (
        <Cart cart={cart} onClose={closeCart} removeCart={removeCart} setCart={setCart} />
      )}

      {/* WARNING POPUP */}
      {warning && (
        <Box
          position="fixed"
          top="50px"
          left="50%"
          transform="translateX(-50%)"
          bg="black"
          color="white"
          px={6}
          py={3}
          borderRadius="md"
          zIndex={1000}
        >
          Item already added
        </Box>
      )}
      {notUserWarning && (
        <Box
          position="fixed"
          top="50px"
          left="50%"
          transform="translateX(-50%)"
          bg="black"
          color="white"
          px={6}
          py={3}
          borderRadius="md"
          zIndex={1000}
        >
          You are not a user
        </Box>
      )}
    </Box>
  );
};

export default Shop;
