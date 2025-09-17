// 1) getRange(start, end, step = 1)
function getRange(start, end, step = 1) {
  const result = [];
  if (step === 0) throw new Error("Шаг не может быть 0");

  if (start <= end) {
    for (let i = start; i <= end; i += step) result.push(i);
  } else {
    for (let i = start; i >= end; i -= step) result.push(i);
  }
  return result;
}

// 2) myReverse(str)
function myReverse(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

// 3) maskCard(cardNumber, maskChar = "X")
function maskCard(cardNumber, maskChar = "X") {
  const start = cardNumber.slice(0, 6);
  const end = cardNumber.slice(-4);
  const middle = maskChar.repeat(cardNumber.length - 10);
  return start + middle + end;
}

// Тесты в консоли
console.log(getRange(1, 10));             // [1..10]
console.log(getRange(10, 30, 5));         // [10,15,20,25,30]
console.log(myReverse("123456789"));      // "987654321"
console.log(maskCard("4815154823541789"));        // "481515XXXXXX1789"
console.log(maskCard("4815154823541789", "*"));   // "481515******1789"
