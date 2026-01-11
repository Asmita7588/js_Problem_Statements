function firstMissingPositive(nums) {
    let n = nums.length;

    for (let i = 0; i < n; i++) {
        
        while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
            
            let targetIndex = nums[i] - 1;
            let temp = nums[i];
            nums[i] = nums[targetIndex];
            nums[targetIndex] = temp;
        }
    }

  
    for (let i = 0; i < n; i++) {
        if (nums[i] !== i + 1) {
            return i + 1; 
        }
    }

    
    return n + 1;
}


console.log(firstMissingPositive([3, 4, -1, 1])); // Output: 2