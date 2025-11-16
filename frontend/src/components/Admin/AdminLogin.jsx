import { useState } from "react";
import { useAdminLogin } from '../../hooks/AdminHook/useAdminLogin'
import { motion } from 'framer-motion';
import { Box, Button, Heading, Input, Checkbox } from "@chakra-ui/react";
    
const AdminLogin = () => {
        const [admin, setAdmin] =  useState('')
        const [password, setPassword] =  useState('')
        const {login, error, isLoading} = useAdminLogin()
        const [show, setShow] = useState(false)
    
        const handleSubmit = async (e) =>{
            e.preventDefault()
            
            await login(admin, password);
        }
         const formStyle ={
            padding: '30px 80px', 
            height: '300px',
            borderRadius: '5px',
            boxShadow: '1px 2px 10px #7d6b57',
             ':hover': {
                boxShadow: '3px 3px 20px #7d6b57' 
            }
        }
        const inpStyle ={
            marginBottom: '15px',
            width: '230px',
            padding: '7px',
            paddingLeft: '10px',
            borderRadius: '3px',
            border: '1px solid #7d6b57',
            outline: 'none',
             _focus: { boxShadow: 'none', borderColor: '#7d6b57' },
             _hover: { borderColor: '#7d6b57' },
        }
        return (
        <motion.div className="login" initial={{opacity: 0, x:"-100%"}} 
            animate={{opacity: 1, x:0}} exit={{opacity: 0, x:"-100%"}}
            transition={{type: "tween",duration:0.5}}>
            <Box sx={formStyle}>
            {error && <div className="error">{error}</div>}
            <form onSubmit={handleSubmit}>
                <Heading as='h3' fontSize={'19px'} color={'#7d6b57'}>Admin Login</Heading>
                <br />
                <Input type="text" sx={inpStyle}
                name="user" placeholder="Username" 
                onChange={(e)=> setAdmin(e.target.value)} value={admin} autoComplete="false"/>
                <br />
                <Input type={show ? 'text' : 'password'}
                 name="password" 
                 sx={inpStyle}
                 placeholder="Password" 
                 onChange={(e)=> setPassword(e.target.value)} value={password} autoComplete="false"/>
                <br />
                 <Checkbox onChange={()=> setShow((prev)=> !prev)} value={show} mb={'7px'}>show password</Checkbox>
                 <Button type="submit"
                  display={'block'} 
                  variant='unstyled'
                  bg={'#7d6b57'} 
                  textColor={'#fff'} 
                  disabled={isLoading}
                  style={{ padding: isLoading ? '8px 30px' : '8px 25px'}}>
                    {isLoading ?
                     "Logging in..." : "Login"}
                </Button>
            </form>
            </Box>
        </motion.div>
          );
    }
 
export default AdminLogin;