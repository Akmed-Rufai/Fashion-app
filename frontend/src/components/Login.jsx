import { useState } from "react";
import { useLogin } from '../hooks/useLogin'
import { motion } from 'framer-motion';
import { Box, Button, Heading, Input, Checkbox } from "@chakra-ui/react";
    
const Login = () => {
        const [username, setUsername] =  useState('')
        const [password, setPassword] =  useState('')
        const {login, error, isLoading} = useLogin()
        const [show, setShow] = useState(false)
    
        const handleSubmit = async (e) =>{
            e.preventDefault()
            
            await login(username, password);
        }
        const formStyle ={
            padding: '30px 80px', 
            height: '300px',
            borderRadius: '5px',
            boxShadow: '1px 2px 10px #7a5c34',
             ':hover': {
                boxShadow: '3px 3px 20px #7a5c34' 
            }
        }
        const inpStyle ={
            marginBottom: '15px',
            width: '230px',
            padding: '7px',
            paddingLeft: '10px',
            borderRadius: '3px',
            border: '1px solid #7a5c34',
            outline: 'none',
             _focus: { boxShadow: 'none', borderColor: '#7a5c34' },
             _hover: { borderColor: '#7a5c34' },
        }
        return (
        <motion.div className="login" initial={{opacity: 0, x:"-100%"}} 
        animate={{opacity: 1, x:0}} exit={{opacity: 0, x:"-100%"}}
        transition={{type: "tween",duration:0.5}}>
            <Box sx={formStyle}>
            {error && <div className="error">{error}</div>}
            <form onSubmit={handleSubmit}>
                <Heading as='h3' fontSize={'19px'} color={'#7a5c34'}>Login</Heading>
                <br />
                <Input type="text" sx={inpStyle}
                name="user" placeholder="Username" 
                onChange={(e)=> setUsername(e.target.value)} value={username} autoComplete="false"/>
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
                  bg={'#7a5c34'} 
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
 
export default Login;