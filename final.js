//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== 'number' || typeof discount !== 'number' || discount < 0 || discount > 100) {
        return 'Invalid'
    }
    let discountPrice = (currentPrice * discount) / 100;
    let finalPrice = currentPrice - discountPrice;
    return finalPrice.toFixed(3)
}

//Problem-02: OTP Validation for Zapshift
function validOtp(otp) {
    if (typeof otp !== 'string') {
        return "Invalid"
    }
    if (otp.length === 8 && otp.startsWith('ph-')) {
        return true
    }
    else {
        return false
    }
}

//Problem-03: BCS Final Score Calculator
function finalScore(omr) {
    if (typeof omr !== 'object' || Array.isArray(omr)) {
        return 'Invalid';
    }
    const { right, wrong, skip } = omr;
    if (typeof right !== 'number' || typeof wrong !== 'number' || typeof skip !== 'number') {
        return 'Invalid'
    }
    if (right + wrong + skip !== 100) {
        return 'Invalid'
    }
    const score = (right * 1) - (wrong * 0.5)
    return Math.round(score)
}

//Problem-04: Upcoming Gono Vote
function gonoVote(array) {
    if (!Array.isArray(array)) {
        return 'Invalid'
    }
    let haVot = 0;
    let naVot = 0;
    for (let vote of array) {
        if (vote === 'ha') {
            haVot++;
        }
        else if (vote === 'na') {
            naVot++;
        }
    }
    if (haVot > naVot) {
        return true;
    }
    else if (haVot === naVot) {
        return 'equal';
    }
    else {
        return false
    }

}

//Problem-05: Text Analyzer for an AI Company
function analyzeText(str) {
    if (typeof str !== 'string') {
        return 'Invalid'
    }
    if (str.trim().length === 0) {
        return 'Invalid'
    }

    const words = str.split(" ")
    let longestWord = ""
    for (let word of words) {
        if (word.length > longestWord.length) {
            longestWord = word
        }
    }
    const token = str.split(" ").join("").length
    return { longwords: longestWord, token: token }
}

