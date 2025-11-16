import { useState } from "react";
import { useAdminSignup } from "../../hooks/AdminHook/useAdminSignUp";
import { Box, Button, Heading, Input, Checkbox, Textarea, Select } from "@chakra-ui/react";


const AdminReg = () => {
    const [admin, setAdmin] = useState('')
    const [password, setPassword] = useState('')
    const [passwordMatch, setPasswordMatch] = useState('')
    const [bio, setBio] = useState('')
    const [type, setType] = useState('')
    const [tel, setTel] = useState('')
    const [address, setAddress] = useState('')
    const [show, setShow] = useState(false)
    const [sho, setSho] = useState(false)
    const {signup, error, isLoading, setError} = useAdminSignup()

    const handleSubmit= async(e)=>{
        e.preventDefault()

        if(password !== passwordMatch){
            setError('password does not match')
            return;
        }
        
        await signup(admin, password, passwordMatch, type, bio, address, tel)
    }
    const handlePasswordChange = (e) => {
      setPassword(e.target.value);
      
      if (passwordMatch && e.target.value !== passwordMatch) {
        setError('Passwords do not match');
      } else {
        setError('');
      }
    };

    const handlePasswordMatchChange = (e) => {
      setPasswordMatch(e.target.value);
      
      if (password && e.target.value !== password) {
        setError('Passwords do not match');
        } else {
          setError('');
        }setError
      };
      const formStyle ={
          padding: '30px 80px', 
          height: '700px',
          width: '500px',
          borderRadius: '5px',
          boxShadow: '1px 2px 10px #7d6b57',
            ':hover': {
              boxShadow: '3px 3px 20px #7d6b57' 
          }
      }
      const inpStyle ={
          marginBottom: '15px',
          width: '330px',
          padding: '7px',
          paddingLeft: '10px',
          borderRadius: '3px',
          border: '1px solid #7d6b57',
          outline: 'none',
            _focus: { boxShadow: 'none', borderColor: '#7d6b57' },
            _hover: { borderColor: '#7d6b57' },
      }
    return (
    <div className="reg">
        <Box sx={formStyle}>
        {error ? <div className='error'>{error}</div>: ''}
        <form onSubmit={handleSubmit}>
             <Heading as={'h3'} fontSize={'18px'} color={'#7d6b57'}>Admin Signup</Heading>
             <br />
            <Input type="text" sx={inpStyle}
            name="admin" placeholder="Username" 
            onChange={(e)=> setAdmin(e.target.value)} value={admin} autoComplete="true"/>
          
            <Input type={show ? 'text' : 'password'}
             sx={inpStyle}
             name="password" 
             placeholder="Password" 
             onChange={handlePasswordChange} value={password} autoComplete="false"/>
             <p onClick={()=> setShow(true)}>show</p>
           
             <Input type={sho ? 'text' : 'password'}
             sx={inpStyle}
             name="passwordMatch" 
             placeholder="retype password" 
             onChange={handlePasswordMatchChange} value={passwordMatch} autoComplete="false"/>
             <p onClick={()=> setSho(true)}>show</p>
           
            <Input type="text"
             name="address" 
             sx={inpStyle}
             placeholder="address" 
             onChange={(e)=> setAddress(e.target.value)} value={address}autoComplete="false" />
        
            <Textarea
             name="bio" 
             sx={inpStyle}
             placeholder="bio" 
             onChange={(e)=> setBio(e.target.value)} value={bio}>
             </Textarea>
       
            <Select
             name="type" 
             sx={inpStyle}
             placeholder="type" 
             onChange={(e)=> setType(e.target.value)} value={type}>
                <optgroup>
                    <option value="select bussiness">select type of business</option>
                    <option value="fashion">fashion</option>
                    <option value="business">business</option>
                    <option value="both">both</option>
                </optgroup>
             </Select>
          
            <Input type="number"
             name="tel" 
             sx={inpStyle}
             placeholder="tel" 
             onChange={(e)=> setTel(e.target.value)} value={tel} autoComplete="false"/>

            <Checkbox onChange={()=> setShow((prev)=> !prev)} value={show} mb={'7px'}>show password</Checkbox>
            <Button type="submit" 
              display={'block'} 
              variant='unstyled'
              bg={'#7d6b57'} 
              textColor={'#fff'} 
              disabled={isLoading}
              style={{ padding: isLoading ? '8px 30px' : '8px 25px'}}>
                {isLoading ?"Signing up..." : "Sign Up"}
            </Button>
        </form>
        </Box>
    </div>
      );
}
 
export default AdminReg;