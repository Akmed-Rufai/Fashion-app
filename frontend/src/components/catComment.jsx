import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import { useSelector } from "react-redux";
import {
  Box,
  Heading,
  Image,
  Text,
  Flex,
  Button,
  Spinner,
  useBreakpointValue,
} from "@chakra-ui/react";
import { BiSolidUserCircle } from "react-icons/bi";
import CatCommentPage from "../components/catCommentPage";

const API_URL = import.meta.env.VITE_API_URL;

const CatComment = () => {
  const [pic, setPic] = useState([]);
  const [comment, setComment] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const user = useSelector((state) => state.auth.user);
  const admin = useSelector((state) => state.admin.admin);
  const navigate = useNavigate();
  const { id } = useParams();

  const getToken = () => {
    if (admin) return admin.token;
    if (user) return user.token;
    return null;
  };

  const token = getToken();

  const fetchData = useCallback(async () => {
    if (!token) return;
    const response = await fetch(`${API_URL}/api/catupload/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.ok) {
      setPic(data);
      setIsLoading(false);
      setComment(data.comment);
    }
  }, [id, token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const imageSize = useBreakpointValue({ base: "100%", md: "400px" });

  return (
    <Box minH="100vh" bg="gray.100" p={{ base: 0, md: 8 }}>
      {/* BACK BUTTON */}
      <Button
        size="sm"
        bg="blackAlpha.800"
        color="white"
        position="fixed"
        top={{base: '75px', md:'92px', lg:'90px'}}
        left={{base: '13px', md:'79px', lg:'32px'}}
        _hover={{ bg: "blackAlpha.700" }}
        onClick={() => navigate(-1)}
        zIndex="10"
      >
        Back
      </Button>

      {/* LOADING STATE */}
      {isLoading ? (
        <Flex justify="center" align="center" minH="80vh">
          <Spinner size="xl" color="red.400" />
        </Flex>
      ) : (
        <Flex
          direction={{ base: "column", lg: "row" }}
          align="flex-start"
          gap={{base:0, sm:2, md:4}}
          justify="center"
        >
          {/* IMAGE SECTION */}
          <Box
            flex="1"
            maxW={{ base: "100%", lg: "500px" }}
            mx="auto"
            bg="white"
            rounded="md"
            shadow="md"
            overflow="hidden"
            position="relative"
          >
            <Image
              src={pic.image}
              alt={pic.desc}
              w="100%"
              h={{ base: "100%", md:'700px', lg: "450px" }}
              objectFit="cover"
              loading="lazy"
            />

            <Flex
              bg="blackAlpha.700"
              color="white"
              justify="space-around"
              p={3}
              fontWeight="medium"
            >
              <Text>{pic.likes?.length || 0} Likes</Text>
              <Text cursor="pointer">Download</Text>
              <Text cursor="pointer" onClick={() => setModal(true)}>
                Show
              </Text>
            </Flex>
          </Box>

          {/* COMMENT SECTION */}
          <Box
            flex="1"
            bg="white"
            rounded="md"
            shadow="md"
            w={{base:'100%', md:'90%', lg:'100%'}}
            mx={{base: '0', md:'auto', lg: '0'}}
            p={{ base: 4, md: 6 }}
            maxH="80vh"
            overflowY="auto"
          >
            <Flex align="center" gap={1}>
              <BiSolidUserCircle size="40px" color="#E53E3E" />
              <Heading fontSize="xl" color="red.400">
                {pic.admin_id?.username}
              </Heading>
            </Flex>

            <Text mb={4} color="gray.700">
              {pic.desc}
            </Text>

            {/* COMMENT INPUT */}
            <CatCommentPage fetchData={fetchData} />

            {/* EXISTING COMMENTS */}
            <Box mt={6}>
              {comment.length !== 0 ? (
                comment.map((com, index) => (
                  <Box key={index} mb={5} borderBottom="1px solid #eee" pb={3}>
                    <Flex align="center" gap={2}>
                      <BiSolidUserCircle size="32px" color="salmon" />
                      <Text fontWeight="semibold" color="gray.800">
                        {com.postedByUser
                          ? com.postedByUser.username
                          : com.postedByAdmin.username}
                      </Text>
                    </Flex>
                    <Text pl={8} mt={1} color="gray.600">
                      {com.comment}
                    </Text>
                  </Box>
                ))
              ) : (
                <Box textAlign="center" mt={10} color="gray.500">
                  No comment yet
                </Box>
              )}
            </Box>
          </Box>
        </Flex>
      )}

      {/* MODAL VIEW */}
      {modal && (
        <Flex
          position="fixed"
          top="0"
          left="0"
          w="100%"
          h="100%"
          bg="blackAlpha.800"
          justify="center"
          align="center"
          zIndex="1000"
          p={4}
        >
          <Button
            position="absolute"
            top="20px"
            right="30px"
            bg="red.500"
            color="white"
            rounded="full"
            px={4}
            onClick={() => setModal(false)}
            _hover={{ bg: "red.400" }}
          >
            Close
          </Button>
          <Image
            src={pic.image}
            alt="Preview"
            maxW={{ base: "95%", md: "70%" }}
            maxH="90%"
            objectFit="contain"
            rounded="xl"
            shadow="2xl"
          />
        </Flex>
      )}
    </Box>
  );
};

export default CatComment;
