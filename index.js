const arr = [3, 7, 2, 9, 5];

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
  console.log(secondLargest);
}
secondLargest(arr);

function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

console.log(reverseString("hello"));
