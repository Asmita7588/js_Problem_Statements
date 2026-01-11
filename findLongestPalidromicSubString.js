function LongestPalindrome(s){
    if(s.length < 0) return " "

    let start = 0, end = 0;

    for(i = 0 ; i< s.length; i ++){

        let len1 = ExpandFromCenter (s, i, i); // for aba

        let len2 = ExpandFromCenter (s, i, i + 1); // for abba
    

      let len = Math.max(len1, len2);

      if(len > end- start){
        start = i - Math.floor(len -1 / 2);
        end = i + Math.floor(len/2);
      }
    }

      return s.substring(start, end+ 1);
}

function ExpandFromCenter(s, left, right){
    while(left >= 0 && right < s.length && s[left] === s[right]){

        left--;
        right++;
    }

    return right - left - 1;

}

console.log(LongestPalindrome("abbacdc"))

console.log(LongestPalindrome("Madam".toUpperCase()))
console.log(LongestPalindrome("aba"))