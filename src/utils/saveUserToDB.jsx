import axios from "axios";

const saveUserToDB = async (user) => {
  const newUser = {
    name: user.displayName,
    email: user.email,
    photo: user.photoURL,
    role: "participant", // default role
  };

  try {
    const res = await axios.post("https://mcms-server-seven.vercel.app/api/users", newUser);
    console.log("✅ User saved to DB:", res.data);
  } catch (error) {
    console.error("❌ Failed to save user:", error.message);
  }
};

export default saveUserToDB;
