import { useState } from "react";
import friends from "../datas/friends";

export default function FriendList() {
  const [follow, setFollow] = useState(friends.map((f) => f.isFollowing));

  const handleFollow = (index) => {
    const newFollow = [...follow];
    newFollow[index] = !newFollow[index];
    setFollow(newFollow);
  };

  return (
    <div
      className="container"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h3>Total Friends: {friends.length}</h3>

      {friends.map((f, index) => (
        <div
          key={f.id}
          style={{
            width: "300px",
          }}
        >
          <h5>
            {f.name} - {f.age} - {f.address}{" "}
            <button onClick={() => handleFollow(index)}>
              {follow[index] ? "Unfollow" : "Follow"}
            </button>
          </h5>
        </div>
      ))}
    </div>
  );
}
