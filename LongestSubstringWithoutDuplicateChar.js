function longestUniqueSubstringLength (s){
    let max = 0 ;

    for (let i = 0 ; i < s.length; i++){
        let checked = {};

        let count = 0;

        for(let j = i ; j<s.length; j++){
            if(checked[s[j]] === true)
                break;

                checked[s[j]] = true;
                count++;

                if(count > max)
                max = count
            
        }
    }
    return max;
}

console.log(longestUniqueSubstringLength("abcabcbb"))