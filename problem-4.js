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