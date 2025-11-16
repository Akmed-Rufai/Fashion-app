// const nodemailer = require('nodemailer')
// const {google} = require('googleapis')


// const oAuthClient = new google.auth.OAuth2(
//     process.env.CLIENT_ID,
//     process.env.CLIENT_SECRET,
//     process.env.REDIRECT_URI,
// )

// oAuthClient.setCredentials({
//     refresh_token: process.env.OAUTH_REFRESH_TOKEN
// })

// const transport = nodemailer.createTransport({
//     service: 'gmail',
//     auth:{
//         type: 'OAuth2',
//         user: process.env.EMAIL_HOST,
//         clientId:  process.env.CLIENT_ID,
//         clientSecret: process.env.CLIENT_SECRET,
//         refreshToken: process.env.OAUTH_REFRESH_TOKEN,
//         acessToken: acessToken.token
//     },
//     debug: true,
//     logger: true
// })

// await.transport.verify()
// console.log('SMTP server is ready to send eamil');


// const mailOptions = {
//     from: `'${name}' <${name}>`,
//     to: process.env.EMAIL_RECEIVE,
//     replyTo: email,
//     subject,
//     html: `
//         <h1>Name: ${name} </h1>
//         <p>Email: ${email} </p>
//         <p>Subject: ${subject} </p>
//         <p>Message: ${message} </p>
//         <p><i> Message from Tailor App Website</i></p>
//     `   
// }

// console.log('mail options', mailOptions);

// await transport.sendMail(mailOptions)
// console.log('email sent successfully');

// return res
// .status(200)
// .json({status: 'success', message: 'Email successfully sent'})

 

