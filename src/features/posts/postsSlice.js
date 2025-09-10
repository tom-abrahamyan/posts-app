import { createSlice, nanoid } from "@reduxjs/toolkit";
import { sub } from "date-fns";

const initialState = [
  {
    id:'1', 
    title: "Learning Redux Toolkit", 
    content: "Lorem Ipsum is simply dummy text of the printing.",
    date: sub(new Date(), {minutes: 7}).toISOString(),
    reactions:{
              thumbsUp: 0,
              wow: 0,
              heart: 0,
              rocket: 0,
              coffee: 0,

            }
  },
  {
    id:'2', 
    title: "Learning React Router Basic", 
    content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    date: sub(new Date(), {minutes: 10}).toISOString(),
    reactions:{
              thumbsUp: 0,
              wow: 0,
              heart: 0,
              rocket: 0,
              coffee: 0,

            }
  },
]

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers:{
    postAdded: {
      reducer(state, action){
        state.push(action.payload);
      },
      prepare(title, content, userId){
        return {
          payload:{
            id: nanoid(),
            title,
            content,
            date: new Date().toISOString(),
            userId,
            reactions:{
              thumbsUp: 0,
              wow: 0,
              heart: 0,
              rocket: 0,
              coffee: 0,

            }
          }
        }
      }
    },
    reactionAdded(state, action){
      const {postId, reaction} = action.payload;
      const existingPost = state.find(post => post.id === postId)
      if(existingPost){
        existingPost.reactions[reaction]++
      }
    }
  }
})

export const selectAllPosts = (state) => state.posts;
export const {postAdded ,reactionAdded} = postsSlice.actions;

export default postsSlice.reducer;