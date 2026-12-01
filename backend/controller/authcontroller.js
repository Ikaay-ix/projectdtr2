const bcrypt =  require('bcryptjs');
const jwt = require('jsonwebtoken')
const User = require('../models/usermodel'); // Import the User model
const Auth = require('../models/authmodel'); // Import the Auth model
const signUp = async (req, res) => {
    try {
        // Assuming 'Auth' model and bcrypt for password hashing are available
        const { email, password, name, age } = req.body;
        if (!email || !password || !name) {
            return res.status(400).json({ message: "Fill in the details" });
        }
        let checkemail = await User.findOne({ email: email });
        if (checkemail) {
            return res.status(400).json({ message: "Email already exists" });
        }
        const hashedPassword = bcrypt.hashSync(password, 10); //ifh4ion4298yy85934nf4in847yn4ciun43

        const user = new User({
            name,
            age
        });
        await user.save();
 
        let user_id = user._id;
        const auth = new Auth({
            email,
            password: hashedPassword,
            userid: user_id
        });
        await auth.save();
        return res.status(200).json({ message: "Sign up successful" });

    }
    catch (err) {
        return res.status(500).json({ message: "Error signing up", error: err.message });
    }
}

const signIn = async (req, res) => {
    // Assuming 'Auth' model and jwt for token generation are available
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Fill in all fields" });
    }
    
    const user = await Auth.findOne({ email });
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid password or email incorrect" });
    }    
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET); // Replace 'secret' with a real secret
    // res.status(200).json({ token });
    res.cookie('access_token', token, { // Set the token in a cookie
        httpOnly: true, // Make the cookie accessible only by the web server
        // sameSite: 'None', //  Allow cross-site cookies (for development, be cautious in production)
        // secure: true,   //  Ensure the cookie is only sent over HTTPS (for production)
        path: '/',       //  Set the cookie path to be accessible across the entire site
    })

    return res.status(200).json({ msg: "Sign in Succeusful" });
};

module.exports = { signUp, signIn }; // Export the functions for use in routes