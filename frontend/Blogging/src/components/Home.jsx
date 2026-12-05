import Navbar from './Navbar.jsx' 
import AllBlog from '../pages/AllBlog.jsx'
import { useAuth } from '../context/AuthContext.jsx';


const Home = () => {
  return (
    <div>
      <Navbar/>
      <AllBlog />
    </div>
  );
};

export default Home;
