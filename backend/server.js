const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const Razorpay = require("razorpay")
const crypto = require("crypto")

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())


/* =========================
   RAZORPAY
========================= */

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
})


/* =========================
   TEST ROUTE
========================= */

app.get("/", (req, res) => {
  res.json({
    message: "Bloom backend is running"
  })
})


/* =========================
   CREATE RAZORPAY ORDER
========================= */

app.post("/create-order", async (req, res) => {

  try {

    const {
      amount
    } = req.body


    if (!amount || amount <= 0) {

      return res.status(400).json({
        error: "Invalid amount"
      })

    }


    const options = {
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: `bloom_${Date.now()}`
    }


    const order =
      await razorpay.orders.create(options)


    res.json({
      success: true,
      order
    })

  } catch (error) {

    console.error(
      "Razorpay order creation error:",
      error
    )

    res.status(500).json({
      success: false,
      error: "Failed to create Razorpay order"
    })

  }

})


/* =========================
   VERIFY PAYMENT
========================= */

app.post("/verify-payment", (req, res) => {

  try {

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body


    const body =
      razorpay_order_id +
      "|" +
      razorpay_payment_id


    const expectedSignature =
      crypto
        .createHmac(
          "sha256",
          process.env.RAZORPAY_KEY_SECRET
        )
        .update(body)
        .digest("hex")


    const isValid =
      expectedSignature === razorpay_signature


    if (!isValid) {

      return res.status(400).json({
        success: false,
        error: "Invalid payment signature"
      })

    }


    res.json({
      success: true,
      message: "Payment verified successfully"
    })

  } catch (error) {

    console.error(
      "Payment verification error:",
      error
    )

    res.status(500).json({
      success: false,
      error: "Payment verification failed"
    })

  }

})


/* =========================
   START SERVER
========================= */

const PORT = 5000

app.listen(PORT, () => {

  console.log(
    `Bloom backend running on http://localhost:${PORT}`
  )

})