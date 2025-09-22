import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import logoImage from "/common/logo.jpg";
import { useEffect, useState } from "react";

// import { auth, provider } from "../Firebase";
// import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

const Title = () => (
  <a href="/">
    <img className="logo" src={logoImage} alt="Food Fire Logo" />
  </a>
);

const Header = () => {
  const cartItems = useSelector((store) => store.cart.cartItems);
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const [user, setUser] = useState(null);

  // ✅ Listen to auth state (runs once)
  // useEffect(() => {
  //   const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
  //     setUser(currentUser);
  //   });
  //   return () => unsubscribe();
  // }, []);

  // ✅ Google Login
  // const handleLogin = async () => {
  //   try {
  //     await signInWithPopup(auth, provider);
  //   } catch (error) {
  //     console.error("Login failed:", error);
  //   }
  // };

  // // ✅ Logout
  // const handleLogout = async () => {
  //   try {
  //     await signOut(auth);
  //   } catch (error) {
  //     console.error("Logout failed:", error);
  //   }
  // };

  return (
    <div className="header">
      <Title />
      <div className="nav-items">
        <ul>
          {/* <li>
            {user ? (
              <>
                <img
                  src={user.photoURL}
                  alt="profile"
                  style={{ width: "30px", borderRadius: "50%", marginRight: "8px" }}
                />
                <span>{user.displayName}</span>
            
              </>
            ) : (
        <h1>login</h1>
            )}
          </li> */}
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About US</Link>
          </li>
          {/* <li>
            <Link to="/contact">Contact</Link>
          </li> */}
          {/* <li>
            <Link to="/grocery">Grocery</Link>
          </li> */}
          <li>
            <Link to="/cart">
              Cart 🛒 ({cartItems.length}) - ₹{total}
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
