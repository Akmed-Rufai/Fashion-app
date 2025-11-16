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
import { deleteTrouser } from "../redux/clothingSlice";
import { motion } from "framer-motion";

const API_URL = import.meta.env.VITE_API_URL;
const MotionCard = motion(Card);

const DataDetailThree = ({ dat }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const handleDelete = async () => {
    if (!user) return;

    const response = await fetch(`${API_URL}/api/trouser/${dat._id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${user.token}`,
      },
    });

    if (response.ok) {
      dispatch(deleteTrouser(dat._id));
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
        bgGradient="linear(to-r, teal.400, green.400)"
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
              <Link to={`/edittrouser/${dat._id}`}>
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
              Length:
            </Text>
            <Text fontWeight="bold" color="gray.800">
              {dat.length}
            </Text>
          </HStack>

          <HStack justify="space-between">
            <Text color="gray.600" fontWeight="medium">
              Waist:
            </Text>
            <Text fontWeight="bold" color="gray.800">
              {dat.waist}
            </Text>
          </HStack>

          <HStack justify="space-between">
            <Text color="gray.600" fontWeight="medium">
              Ankle:
            </Text>
            <Text fontWeight="bold" color="gray.800">
              {dat.ankle}
            </Text>
          </HStack>

          <HStack justify="space-between">
            <Text color="gray.600" fontWeight="medium">
              Thigh:
            </Text>
            <Text fontWeight="bold" color="gray.800">
              {dat.thigh}
            </Text>
          </HStack>
        </Flex>
      </CardBody>
    </MotionCard>
  );
};

export default DataDetailThree;
