function analyzeText(str) {
    if (typeof str !== 'string'){
        return 'Invalid'
    }
    if(str.trim().length === 0){
        return 'Invalid'
    }
    
    const words = str.split(" ")
    let longestWord = ""
    for(let word of words){
        if(word.length > longestWord.length){
            longestWord = word
        }
    }
    const token = str.split(" ").join("").length
    return{longwords: longestWord, token:token}
}