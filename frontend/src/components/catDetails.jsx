import { Box, Flex, Text, Image, Button, Heading, Spinner } from "@chakra-ui/react";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const API_URL = import.meta.env.VITE_API_URL;

const CatDetails = () => {
  const { id } = useParams();
  const user = useSelector((state) => state.auth.user);
  const admin = useSelector((state) => state.admin.admin);
  const [isLoading, setIsLoading] = useState(true);
  const [det, setDet] = useState({});
  const navigate = useNavigate()

  useEffect(() => {
    const fetchD = async () => {
      const token = admin?.token || user?.token;
      if (!token) return;
      try {
        const response = await fetch(`${API_URL}/api/catupload/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.ok) {
          setIsLoading(false);
          setDet(data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchD();
  }, [user, admin, id]);

  if (isLoading) {
    return (
      <Flex justify="center" align="center" minH="80vh">
        <Spinner size="xl" color="red.400" />
      </Flex>
    );
  }

  return (
    <Box w="100%" minH="100vh" bg="gray.50">
      <Button
        size="sm"
        bg="blackAlpha.800"
        color="white"
        position="fixed"
        top={{base: '80px', md:'92px', lg:'90px'}}
        left={{base: '27px',sm:'30px', md:'79px', lg:'32px'}}
        _hover={{ bg: "blackAlpha.700" }}
        onClick={() => navigate(-1)}
        zIndex="10"
        >
        Back
      </Button>
      <Flex
        w={{ base: "95%", md: "90%", lg: "100%" }}
        h={'100%'}
        mx={{base:'auto', lg:'0'}}
        direction={{ base: "column", md: "row" }}
        gap={{ base: 8, md: 10 }}
        align="flex-start"
        bg="white"
        shadow="sm"
        p={{ base: 4, md: 8 }}
      >
        {/* IMAGE SECTION */}
        <Box
          flex={{ base: "none", md: "1" }}
          w={{ base: "100%", md: "50%" }}
          textAlign="center"
        >
          <Image
            src={det.image}
            alt={det.fashionModelType}
            w="100%"
            h={{ base: "350px", md: "450px" }}
            objectFit="cover"
            rounded="xl"
            shadow="sm"
            loading="lazy"
            transition="all 0.3s"
            _hover={{ transform: "scale(1.02)" }}
          />
        </Box>

        {/* DETAILS SECTION */}
        <Box
          flex={{ base: "none", md: "1" }}
          w={{ base: "100%", md: "50%" }}
          pt={{ base: 4, md: 0 }}
        >
          <Heading
            as="h2"
            fontSize={{ base: "xl", md: "2xl" }}
            mb={4}
            color="red.400"
          >
            {det.fashionModelType}
          </Heading>

          <Box color="gray.700" fontSize={{ base: "md", md: "lg" }}>
            <Text mb={2}>
              Designer:{" "}
              <Text as="span" fontWeight="bold">
                {det.admin_id?.username}
              </Text>
            </Text>
            <Text mb={2}>
              Fashion Type:{" "}
              <Text as="span" fontWeight="bold">
                {det.fashionModelType}
              </Text>
            </Text>
            <Text mb={2}>
              Description:{" "}
              <Text as="span" color="gray.600">
                {det.desc}
              </Text>
            </Text>
            <Text mb={2}>
              Price:{" "}
              <Text as="span" fontWeight="bold" color="green.500">
                {det.priceRange}
              </Text>
            </Text>
          </Box>

          {/* MEASUREMENTS */}
          {det.fashionModelId && (
            <Box mt={6}>
              <Heading as="h3" size="md" mb={3} color="gray.800">
                Measurements
              </Heading>

              <Box pl={2} color="gray.600" fontSize="md">
                {det.fashionModelType === "Shirt" && (
                  <>
                    <Text>Hand: {det.fashionModelId.hand}</Text>
                    <Text>Neck: {det.fashionModelId.neck}</Text>
                    <Text>Shoulder: {det.fashionModelId.should}</Text>
                    <Text>Body: {det.fashionModelId.body}</Text>
                  </>
                )}
                {det.fashionModelType === "Trouser" && (
                  <>
                    <Text>Waist: {det.fashionModelId.waist}</Text>
                    <Text>Length: {det.fashionModelId.length}</Text>
                    <Text>Ankle: {det.fashionModelId.ankle}</Text>
                    <Text>Thigh: {det.fashionModelId.thigh}</Text>
                  </>
                )}
                {det.fashionModelType === "Skirt" && (
                  <>
                    <Text>Waist: {det.fashionModelId.waist}</Text>
                    <Text>Length: {det.fashionModelId.length}</Text>
                    <Text>Style: {det.fashionModelId.style}</Text>
                  </>
                )}
              </Box>

              <Flex
                mt={6}
                gap={4}
                flexWrap="wrap"
                justify={{ base: "center", md: "flex-start" }}
              >
                <Button
                  bg="red.400"
                  color="white"
                  _hover={{ bg: "red.300" }}
                  px={8}
                  py={6}
                  rounded="xl"
                  shadow="sm"
                >
                  Purchase
                </Button>
                <Button
                  variant="outline"
                  borderColor="red.400"
                  color="red.400"
                  _hover={{ bg: "red.50" }}
                  px={8}
                  py={6}
                  rounded="xl"
                  shadow="sm"
                >
                  Inquiry
                </Button>
              </Flex>
            </Box>
          )}
        </Box>
      </Flex>
    </Box>
  );
};

export default CatDetails;
