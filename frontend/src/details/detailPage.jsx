import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { EditIcon, DeleteIcon } from "@chakra-ui/icons";
import {
  Box,
  Card,
  CardBody,
  CardHeader,
  Flex,
  HStack,
  Heading,
  Text,
  IconButton,
  Divider,
  Tooltip,
} from "@chakra-ui/react";
import { deleteShirt } from "../redux/clothingSlice";
import { motion } from "framer-motion";

const API_URL = import.meta.env.VITE_API_URL;

const MotionCard = motion(Card);

const DataDetail = ({ dat }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const handleDelete = async () => {
    if (!user) return;

    const response = await fetch(`${API_URL}/api/shirt/${dat._id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    });

    if (response.ok) {
      dispatch(deleteShirt(dat._id));
    } else {
      console.error("Failed to delete item:", response.statusText);
    }
  };

  return (
    <MotionCard
      bg="white"
      border="1px solid"
      borderColor="gray.100"
      rounded="2xl"
      shadow="md"
      whileHover={{ scale: 1.02, boxShadow: "0px 6px 16px rgba(0,0,0,0.1)" }}
      transition={{ duration: 0.25 }}
      overflow="hidden"
    >
      {/* Header */}
      <CardHeader
        bgGradient="linear(to-r, red.400, orange.300)"
        color="white"
        py={3}
        px={4}
      >
        <Flex justify="space-between" align="center">
          <Heading fontSize="lg" fontWeight="bold">
            Tailor App
          </Heading>
          <Box>
            <Tooltip label="Edit measurement" hasArrow>
              <Link to={`/editshirt/${dat._id}`}>
                <IconButton
                  aria-label="edit"
                  icon={<EditIcon />}
                  size="sm"
                  colorScheme="whiteAlpha"
                  mr={2}
                />
              </Link>
            </Tooltip>
            <Tooltip label="Delete item" hasArrow>
              <IconButton
                aria-label="delete"
                icon={<DeleteIcon />}
                size="sm"
                colorScheme="whiteAlpha"
                onClick={() => handleDelete(dat._id)}
              />
            </Tooltip>
          </Box>
        </Flex>
      </CardHeader>

      {/* Body */}
      <CardBody px={5} py={4}>
        <Flex direction="column" gap={2}>
          <Divider mb={2} />

          <HStack justify="space-between">
            <Text color="gray.600" fontWeight="medium">
              Hand:
            </Text>
            <Text fontWeight="bold" color="gray.800">
              {dat.hand}
            </Text>
          </HStack>

          <HStack justify="space-between">
            <Text color="gray.600" fontWeight="medium">
              Neck:
            </Text>
            <Text fontWeight="bold" color="gray.800">
              {dat.neck}
            </Text>
          </HStack>

          <HStack justify="space-between">
            <Text color="gray.600" fontWeight="medium">
              Shoulder:
            </Text>
            <Text fontWeight="bold" color="gray.800">
              {dat.should}
            </Text>
          </HStack>

          <HStack justify="space-between">
            <Text color="gray.600" fontWeight="medium">
              Body:
            </Text>
            <Text fontWeight="bold" color="gray.800">
              {dat.body}
            </Text>
          </HStack>
        </Flex>
      </CardBody>
    </MotionCard>
  );
};

export default DataDetail;
