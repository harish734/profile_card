import { useState } from "react";
import { Link } from "react-router-dom";

const userDetail = [
  {
    name: "Harish",
    age: 19,
    role: "React Developer",
    img: "images/1.jpg",
    online: true,
  },
  {
    name: "Akash",
    age: 15,
    role: "App Developer",
    img: "images/2.jpg",
    online: false,
  },
  {
    name: "Gokul",
    age: 28,
    role: "MERN Developer",
    img: "images/1.jpg",
    online: true,
  },
  {
    name: "Vasanth",
    age: 20,
    role: "UI/UX Designer",
    img: "images/3.jpg",
    online: true,
  },
];

function User(props) {
  const [msg, setMsg] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);

  const handleClick = () => {
    if (!isFollowing) {
      setIsFollowing(true);
    } else {
      const unFollowConfirm = window.confirm(
        `Are you sure to unfollow the ${props.name} account.`
      );
      if (unFollowConfirm) {
        setIsFollowing(false);
      }
    }
  };
  const clickMsg = () => {
    if (!props.online) {
      alert(`${props.name} is offline, so please try after sometime`);
    } else {
      if (isFollowing) {
        setMsg(true);
        alert("Hii, What can i help you?");
      } else {
        setMsg(false);
        alert("Please follow before you message!");
      }
    }
  };
  return (
    <div className="card-container">
      <img src={props.img} alt="" />
      <h1>{props.name}</h1>
      <h3>{props.age}</h3>
      <h4>{props.role}</h4>
      <span
        style={{ backgroundColor: props.online ? "green" : "#df2626" }}
        className="status"
      >
        {props.online ? "online" : "offline"}
      </span>
      <div className="btn">
        <button onClick={clickMsg}>Message</button>
        <button onClick={handleClick}>
          {isFollowing ? "Following" : "Follow"}
        </button>
      </div>
    </div>
  );
}

export const UserCard = () => {
  return (
    <>
      <div className="createBtnContainer">
        <Link to="/input">
          <button>Create New Profile</button>
        </Link>
      </div>
      <div className="container">
        {userDetail.map((user, index) => (
          <User
            key={index}
            name={user.name}
            age={user.age}
            role={user.role}
            img={user.img}
            online={user.online}
          />
        ))}
      </div>
    </>
  );
};
