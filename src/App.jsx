import PostsList from "./features/posts/PostsList/PostsList.jsx";
import AddPostsForm from "./features/posts/AddPostForm/AddPostsForm.jsx";
import "./App.css";

function App() {


  return (
    <div className="App">
      <AddPostsForm />
      <PostsList />
    </div>
  );
}

export default App;
