const arr = [3, 7, 2, 9, 5];

// this function returns the second largest number from the given array
function secondLargest(arr) {
  let largest = arr[0];
  let secondLargest = arr[1];

  if (secondLargest > largest) {
    let temp = largest;
    largest = secondLargest;
    secondLargest = temp;
  }

  for (let i = 2; i < arr.length; i++) {
    let num = arr[i];

    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num > secondLargest && num !== largest) {
      secondLargest = num;
    }
  }
  return secondLargest;
}
console.log(secondLargest(arr));

// this function returns the reversed of a string
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

console.log(reverseString("hello"));
