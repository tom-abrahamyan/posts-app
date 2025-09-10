import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { postAdded } from '../postsSlice.js';
import { selectAllUsers } from "../../users/usersSlice.js";
import "./AddPostsForm.css";

const AddPostsForm = () => {
  const dispatch = useDispatch();
  const users = useSelector(selectAllUsers);

  const [title,setTitle] = useState('');
  const [content,setContent] = useState(''); 
  const [userId,setUserId] = useState(''); 

  
  const inputChange = (e) => setTitle(e.target.value);
  const contentChange = (e) => setContent(e.target.value);
  const authorChange = (e) => setUserId(e.target.value);

  const handleClick = (e) => {
    e.preventDefault();
    if(title && content){
      dispatch(postAdded(title, content, userId));
      setTitle('');
      setContent('');
      setUserId('');
    }
  }

  const canSave = Boolean(title) && Boolean(content) && Boolean(users);

  const usersOption = users.map((user) => {
    return (
      <option key={user.id} value={user.id}>
        {user.name}
      </option>
    )
  })

  return (
    <section className='addPostSection'>
      <h1>Add new posts</h1>
      <form >
        <label htmlFor="postTitle">Post Title:</label>
        <input 
          id='postTitle'
          type="text" 
          value={title}
          onChange={inputChange}
        />
        <label htmlFor="postAuthor">Post Author:</label>
        <select id="postAuthor" value={userId} onChange={authorChange}>
          <option value=""></option>
          {usersOption}
        </select>
        <label htmlFor="postContent">Post Content:</label>
        <textarea 
          id="postContent"
          name='postContent'
          value={content}
          onChange={contentChange}
        ></textarea>
        <button 
          onClick={handleClick}
          disabled={!canSave}
        >
          Add Post
        </button>
      </form>
    </section>
  )
}

export default AddPostsForm