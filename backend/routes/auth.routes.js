import express from "express"


import { githubAuth, googleAuth, resendEmailOtp, resetPassword, sendOtp, signIn, signOut, signUp, verifyEmailOtp, verifyOtp } from "../controllers/auth.controllers.js"

const authRouter = express.Router()

authRouter.post('/signup', signUp)
authRouter.post('/verify-email-otp',verifyEmailOtp)
authRouter.post('/signin', signIn)
authRouter.get('/signout', signOut)

authRouter.post('/send-otp', sendOtp)
authRouter.post('/verify-otp', verifyOtp)
authRouter.post('/reset-password', resetPassword)

authRouter.post("/resend-email-otp", resendEmailOtp);


authRouter.post('/google-auth', googleAuth)
authRouter.post('/github-auth', githubAuth)


export default authRouter