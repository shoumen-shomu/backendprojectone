const axios = require('axios');

let paymentController = async (req,res)=>{
try {
    const response = await axios.post(
      'https://sandbox.aamarpay.com/jsonpost.php',
      {
        store_id: 'aamarpaytest',
        tran_id: `TRX${Date.now()}`,
        success_url: 'https://www.merchantdomain.com/successpage.html',
        fail_url: 'https://www.merchantdomain.com/failedpage.html',
        cancel_url: 'https://www.merchantdomain.com/cancelpage.html',
        amount: '10.0',
        currency: 'BDT',
        signature_key: process.env.AAMARPAY_SIGNATURE_KEY,
        desc: 'Merchant Registration Payment',
        cus_name: 'Name',
        cus_email: 'payer@merchantcustomer.com',
        cus_add1: 'House B-158 Road 22',
        cus_add2: 'Mohakhali DOHS',
        cus_city: 'Dhaka',
        cus_state: 'Dhaka',
        cus_postcode: '1206',
        cus_country: 'Bangladesh',
        cus_phone: '+8801704',
        type: 'json'
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      message: 'Payment request failed',
      error: error.response?.data || error.message
    });
  }
    
}

module.exports = {paymentController} 