// TODO: Create an empty array called colors
// TODO: Add three colors to the array using push()
// TODO: Create another array called numbers with five numbers
// TODO: Remove the last color from the colors array
// TODO: Add a new color to the beginning of the colors array
// TODO: Print the length of both arrays

let colors = []
colors.push("green", "purple", "orange")

console.log(colors)
console.log(colors.length)

let numbers = [5, 10, 15, 20, 25]

colors.pop("orange")

colors.unshift("blue")
console.log(colors)
console.log(numbers)

console.log(numbers.length)