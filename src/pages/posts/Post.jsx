import React from "react";
import { useParams } from "react-router-dom";
import usePostStore from "../../stores/post";
const { id } = useParams();
const { getUser } = usePostStore();
const currentPost = getUser(Number(id));
function Post(props) {
  return <div></div>;
}

export default Post;
