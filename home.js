import { useState , useEffect} from "react";
import Bloglist from './blogList';
const Home = () => {
    const [blogs,setBlogs]=useState([
        {title:"My Blog1", body:"Body of Blog1", author:"Ramu", id:1},
        {title:"My Blog2", body:"Body of Blog2", author:"Tom", id:2},
        {title:"My Blog3", body:"Body of Blog3", author:"Tom", id:3},
        {title:"My Blog4", body:"Body of Blog4", author:"cruise", id:4},
        {title:"My Blog5", body:"Body of Blog5", author:"Tom", id:5}
    
 ]);
const handleDelete = (id) => {
const newBlogs=blogs.filter(blog =>
blog.id !== id);
setBlogs(newBlogs);
}
useEffect(() => {
console.log('Hello');
console.log(blogs);
});

    return ( 
        <div className="blog-list">
            <Bloglist blogs={blogs} tittle="all Blogs!"handleDelete={handleDelete}/>
            <Bloglist blogs={blogs.filter((blog) => blog.author==="Tom")}tittle="This is Home" />
            

            
        </div>
        
     );
}

export default Home;
