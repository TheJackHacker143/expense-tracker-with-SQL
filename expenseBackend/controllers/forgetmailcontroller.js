const ForgetMail = require("../models/ForgotPasswordRequests") // model for forgot password requests
const Users = require("../models/UsersTable") // model for users
const bcrypt = require("bcrypt") // library to hash passwords
const { v4: uuidv4 } = require("uuid") // library to generate unique tokens
const path = require("path") // node module to handle file paths

// ADD FORGOT PASSWORD REQUEST
const addForgotPasswordRequest = async (req, res) => { // function to handle forgot password request
    try {
        const { email } = req.body // get email from request body

        const findUser = await Users.findOne({ where: { email } }) // search for user in database

        // Always send same response
        if (!findUser) { // if user not found
            return res.status(200).json({ // send generic message
                message: "If this email is registered, you will receive a reset link." // don't reveal if email exists
            })
        }

        const token = uuidv4() // generate a unique token

        await ForgetMail.create({ // create new forgot password request
            id: token, // store token as id
            isactive: true, // mark request active
            userId: findUser.id, // link to user
            expiresAt: new Date(Date.now() + 60 * 60 * 1000) // set expiry 1 hour from now
        })

        req.resetToken = token // save token in request object
        req.userEmail = email // save email in request object

        return sendmail(req, res) // call send mail function

    } catch (error) { // catch any error
        return res.status(500).json({ message: "Something went wrong" }) // send internal error
    }
}


// SEND MAIL
const sendmail = async (req, res) => { // function to send reset email
    try {
        const { userEmail, resetToken } = req // get email and token from request

        const SibApiV3Sdk = require("sib-api-v3-sdk") // sendinblue sdk
        require("dotenv").config() // load environment variables

        const client = SibApiV3Sdk.ApiClient.instance // create api client
        const apiKey = client.authentications['api-key'] // get api key object
        apiKey.apiKey = process.env.SENDINBLUE_API_KEY // set api key from env

        const transEmailApi = new SibApiV3Sdk.TransactionalEmailsApi() // create email api instance

        await transEmailApi.sendTransacEmail({ // send transactional email
            sender: { // sender details
                email: "nojagudada@gmail.com", // sender email
                name: "Jagan" // sender name
            },
            to: [{ email: userEmail }], // recipient email
            subject: "RESET YOUR PASSWORD", // email subject
            htmlContent: ` // email html content
                <p>Click below link to reset password:</p>
                <a href="http://localhost:3000/password/resetpassword/${resetToken}">
                    Reset Password
                </a>
                <p>This link will expire in 1 hour.</p>
            `
        })

        return res.status(200).json({ // send success response
            message: "If this email is registered, you will receive a reset link." // same generic message
        })

    } catch (error) { // catch any error
        return res.status(500).json({ message: "Error sending email" }) // send error response
    }
}


// RESET PASSWORD PAGE
const resetpassword = async (req, res) => { // function to serve reset password page
    try {
        const { id } = req.params // get token from url

        const request = await ForgetMail.findOne({ where: { id } }) // find token in database

        if (!request || !request.isactive || request.expiresAt < new Date()) { // check if token invalid or expired
            return res.status(400).send("Invalid or expired reset link.") // send error message
        }

        return res.sendFile("C:/Users/parid/OneDrive/Desktop/nodetry/expense2/resetpassword.html") // send reset password html page

    } catch (error) { // catch any error
        return res.status(500).send("Something went wrong") // send internal error
    }
}


// UPDATE PASSWORD
const updatepassword = async (req, res) => { // function to update password
    try {
        const { id } = req.params // get token from url
        const { password } = req.body // get new password from request

        const request = await ForgetMail.findOne({ where: { id } }) // find token in database

        if (!request || !request.isactive || request.expiresAt < new Date()) { // check if token invalid or expired
            return res.status(400).json({ message: "Invalid or expired link" }) // send error
        }

        const user = await Users.findOne({ where: { id: request.userId } }) // find user linked to token

        const hash = await bcrypt.hash(password, 10) // hash new password

        await Users.update( // update user's password in database
            { password: hash }, // new password
            { where: { id: user.id } } // where user id matches
        )

        // Deactivate reset request
        request.isactive = false // mark token as used
        await request.save() // save token status

        return res.status(200).json({ message: "Password reset successfully!" }) // send success message

    } catch (error) { // catch any error
        return res.status(500).json({ message: "Error updating password" }) // send internal error
    }
}

module.exports = { // export all functions
    addForgotPasswordRequest, // export add request function
    resetpassword, // export reset page function
    updatepassword // export update password function
}