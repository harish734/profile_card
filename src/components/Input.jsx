import {Link} from "react-router-dom";

export const Input = () => {
  return (
    <div className="input-container">
      <h1>Create Your Profile</h1>
      <form>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" placeholder="Enter Your Name" />
        <label htmlFor="age">Age:</label>
        <input type="number" id="age" placeholder="Enter Your Age" />
        <label htmlFor="role">Role:</label>
        <input
          type="text"
          id="role"
          placeholder="Enter Your Role(eg: Full Stack Developer)"
        />
        <label htmlFor="profile">Choose Profile:</label>
        <input type="file" accept="image/*" id="profile" />
      </form>
      <button className="createBtn" type="submit">Create</button>
      <Link to="/"><button>Back To Home</button></Link>
    </div>
  );
};
