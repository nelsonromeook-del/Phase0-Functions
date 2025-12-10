const calculateTax = amount => amount * 0.10;
const convertToUpperCase = text => text.toUpperCase();
const findMaximum = (num1, num2) => num1 > num2 ? num1 : num2;
const isPalindrome = word => {
    const reversed = word.split('').reverse().join('');
    return word === reversed;
};

const calculateDiscountedPrice = (originalPrice, discountPercentage) => {
    const discount = originalPrice * (discountPercentage / 100);
    return originalPrice - discount;
};





// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };