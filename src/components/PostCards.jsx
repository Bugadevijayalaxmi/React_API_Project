import React from "react";

const PostCard = ({gender, name, Location})=>{
    return (
        <div className="card-container">
        <div className="PostCard">
            <h3><strong>Gender:</strong> {gender}</h3>
            <p><strong>Title:</strong>{name}</p>
            <p><strong>Location:</strong>{Location}</p>
        </div>
        </div>
    )

}
export default PostCard;