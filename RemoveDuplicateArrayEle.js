function removeDuplicates(nums) {
    if (nums.length === 0) return 0;

    let i = 0; 
    for (let j = 1; j < nums.length; j++) {
       
        if (nums[j] !== nums[i]) {
            i++; 
            nums[i] = nums[j]; 
        }
    }


    return i + 1;
}

let nums = [0,0,1,1,1,2,2,3,3,4,5];
let k = removeDuplicates(nums);
console.log(k); // Output: 5
console.log(nums.slice(0, k));
console.log(removeDuplicates([1, 2, 2, 3, 3, 4, 4, 4]));