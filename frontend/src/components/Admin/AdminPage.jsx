import { Link, Outlet } from "react-router-dom";
import { useState } from "react";


const AdminPage = () => {
    const [click, setClick] = useState(false)
   

    return ( 
   <div className="pages">
      <p onClick={()=> setClick(!click)} style={{position: 'absolute', top: '70px', left:'170px'}}>click</p>
      {click && (
        <div className="sidebar">
          <ul>
            <li><Link to ='/'>Home</Link></li>
            <li><Link to ='uploads'>Upload</Link></li>
            <li><Link to ={'profile'}>Profile</Link></li>
            <li><Link to ='admin'>Catalog</Link></li>
            <li><Link to ='suits'>Message</Link></li>
          </ul>
        </div>
        )}
         <Outlet/>
   </div>
     );
}
 
export default AdminPage;