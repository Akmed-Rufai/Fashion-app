import { Box, Text, Image, Button, Heading } from "@chakra-ui/react";
import { useEffect, useState } from "react";


const Cart = ({ cart, onClose, removeCart, setCart}) => {
    const [price, setPrice] = useState(0)

    const handlePrice = () =>{
      let ans = cart.reduce((total, p)=>{
       return p.priceRange * p.quantity + total
      }, 0)
      setPrice(ans)
    }

    const updateQuantity = (itemId) => {
        const upda = cart.map((item)=> {
         if(item._id === itemId && item.quantity < 10) 
         return {...item, quantity: item.quantity + 1 }
         return item
         })
         setCart(upda)
    };
    const decreaseQuantity = (itemId) => {
        const upda = cart.map((item)=> {
         if(item._id === itemId && item.quantity > 1) 
         return {...item, quantity: item.quantity - 1 }
        return item
         })
         setCart(upda) 
    };
 
    useEffect(()=>{
      handlePrice()
    })

  return ( 
    <Box position="absolute" top="-63px" right="0" minH="100vh" w="350px" bg="#fff" p="10px 20px"  mt='61px'>
      <Box borderBottom="1px solid #ccc"  p='10px 0' display='flex'
       justifyContent='space-between' alignItems='center'>
        <Text fontSize="20px">Shopping Cart</Text>
        <Button colorScheme="teal" onClick={onClose}>X</Button>
      </Box>
      {cart.map((item, index) => (
        <CartItem key={index} item={item} removeCart={removeCart} decreaseQuantity={decreaseQuantity}
         updateQuantity={updateQuantity}/>
      ))}
      {cart.length === 0 ? <Text pt='40px' fontSize='25px' textAlign='center'> Your cart is empty</Text> :
      <>
       <Box mt='4' display='flex' justifyContent='space-between' alignItems='center'>
        <Heading as='h3' fontSize='20px' fontWeight='400'>Sub Total:</Heading>
        <Heading as='h3' fontSize='20px' fontWeight='400'>${price}</Heading>
      </Box>
      <Button colorScheme="teal" mt='4' width='100%'>Pay</Button>
      </> }
    </Box>
  );
};
 
export default Cart;

const CartItem = ({ item, removeCart, updateQuantity, decreaseQuantity }) =>{

return (
    <Box p="20px 5px" borderBottom="1px solid #ccc" display="flex" 
    alignItems="center" justifyContent='space-between'>  
        <Box display="flex" alignItems="center" justifyContent='10px' gap='10px'>
          <Text fontSize='30px' cursor='pointer' onClick={()=> removeCart(item._id)}>X</Text>
          <Image src={item.image} alt={item.desc} boxSize="50px" objectFit="cover" />
        </Box>
        <>
        <Button onClick={()=>decreaseQuantity(item._id)}>-</Button>
        <div>{item.quantity}</div>
        <Button onClick={()=> updateQuantity(item._id)}>+</Button> 
        </>
        <Text>${item.priceRange}</Text>
    </Box>
    )
}