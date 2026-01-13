import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import AuthUser from '../model/userModel.js'

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // validation
    if (!email || !password) {
      return res.json({ success: false, message: "All fields are required!!" });
    }

    const user = await AuthUser.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User doesn't exist!!" });
    }

    // password compare
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials!" });
    }

    // token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      
    );

    return res.json({
      success: true,
      message: "Login successful!!",
      token 
    });

  } catch (err) {
    console.error(err);
    res.json({ success: false, message: "Error Occurred!!" });
  }
};

const registerUser = async (req, res) => {
  try {
    const { name, password, email } = req.body;

    if (!name || !email || !password) {
      return res.json({ success: false, message: "All fields are required!!" });
    }

    const userExists = await AuthUser.findOne({ email });
    if (userExists) {
      return res.json({ success: false, message: "User Already Exists" });
    }
        if(password.length<8){
            return res.json({ success: false, message: "must be greater than 8 digit" });
        }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await AuthUser.create({
      name,
      email,
      password: hashedPassword
    });

    return res.json({ success: true, message: "User Created Successfully" });

  } catch (err) {
    console.log(err);
    res.json({ success: false, message: "Error occurred" });
  }
};

export { loginUser, registerUser };
