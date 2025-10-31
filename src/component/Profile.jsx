import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeInformation } from '../feature/Auth'
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authData = useSelector((state) => state.auth);

  const [user, setUser] = useState({
    fullname: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/");
      return;
    }
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    dispatch(removeInformation());
    navigate("/");
  };

  return (
    <div className="profile-container">
      <h1>Profile</h1>
      <div className="information">
        <span>Full Name : {authData.profile.fullname || user.fullname}</span>
        <span>Email : {authData.profile.email || user.email}</span>
        <span>Password : {authData.profile.password || user.password}</span>
        <button className="btn" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default Profile;
