
const placeOrderBtn = document.getElementById('placeOrderBtn');

if (placeOrderBtn) {
    placeOrderBtn.onclick = () => {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (!user) {
            alert("Please login to proceed with the purchase.");
            window.location.href = 'login.html';
            return;
        }

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        generateEsewaPayment();
    };
}

function generateEsewaPayment() {
    const secretKey = '8gBm/:&EnhH.1/q';
    const productCode = "EPAYTEST";
    
    // Calculate total precisely
    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    // Applying 13% tax as requested for the summary
    const tax = Math.round(subtotal * 0.13); 
    const totalAmount = subtotal + tax;

    const totalAmountStr = totalAmount.toString();

    const time = new Date();
    const transactionId = "E-" + time.getFullYear() + 
                         (time.getMonth() + 1).toString().padStart(2, '0') + 
                         time.getDate().toString().padStart(2, '0') + 
                         time.getHours().toString().padStart(2, '0') + 
                         time.getMinutes().toString().padStart(2, '0') + 
                         time.getSeconds().toString().padStart(2, '0');
    
    const signatureString = `total_amount=${totalAmountStr},transaction_uuid=${transactionId},product_code=${productCode}`;
    
    const hash = CryptoJS.HmacSHA256(signatureString, secretKey);
    const signature = CryptoJS.enc.Base64.stringify(hash);

    const form = document.getElementById('esewaForm');
    form.action = "https://rc-epay.esewa.com.np/api/epay/main/v2/form";

    // Set form values
    document.getElementById('amount').value = subtotal;
    document.getElementById('tax_amount').value = tax;
    document.getElementById('total_amount').value = totalAmountStr;
    document.getElementById('transaction_uuid').value = transactionId;
    document.getElementById('product_code').value = productCode;
    document.getElementById('product_service_charge').value = 0;
    document.getElementById('product_delivery_charge').value = 0;
    document.getElementById('signed_field_names').value = "total_amount,transaction_uuid,product_code";
    document.getElementById('signature').value = signature;
    
    const currentUrl = window.location.href;
    const baseUrl = currentUrl.substring(0, currentUrl.lastIndexOf('/'));
    
    document.getElementById('success_url').value = baseUrl + "/success.html";
    document.getElementById('failure_url').value = baseUrl + "/failure.html";

    form.submit();
}
