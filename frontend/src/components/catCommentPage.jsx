import { Box, Button, Textarea } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";

const API_URL = import.meta.env.VITE_API_URL;
const CatCommentPage = ({fetchData}) => {
    const [commentData, setCommentData] = useState([])
    const [error, setError] = useState(null)
    const [comment, setComment] = useState ('')
    const user = useSelector((state) => state.auth.user);
    const admin = useSelector((state) => state.admin.admin);

    const {id} = useParams()

    const getToken = () => {
      if (admin) return admin.token;
      if (user) return user.token;
      return null;
     };
  
    const token = getToken()


    const handleCommentSubmit = async () => {
        if(!token) return
        if(comment === ''){
          setError('cannot be empty')
         setTimeout(()=>{
           setError(null)
          }, 2000)
          return
        }
        const response = await fetch(`${API_URL}/api/catupload/${id}`, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ comment: comment })
        });

        if (response.ok) {
            const newCommentData = await response.json();
            setCommentData([...commentData, newCommentData]);
            setComment("")
            fetchData()  
            setError(null)
        }
        
    };
    return (
        <Box mt='20px'>
            {error && <div className='error'>{error}</div>}  
            <Textarea type='text' w='100%' onChange={(e)=> setComment(e.target.value)}
             value={comment} borderColor='salmon' rows='1' mb={'5px'}
            >
            </Textarea>
            <Button type='submit' onClick={handleCommentSubmit}>Submit</Button> 
        </Box>
      )
}
 
export default CatCommentPage;