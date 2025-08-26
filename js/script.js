function checkPalindrome() {
  const input = document.getElementById("word").value.trim().toLowerCase();
  const reversed = input.split("").reverse().join("");
  const result = document.getElementById("result");
 
  if (!input){
    result.textContent = "Please enter a word!";
    result.style.color = "yellow";
    return;
  }

  if (input === reversed) {
    result.textContent = `"${input}" is a Palindrome `;
    result.style.color = "lime";
  } else {
    result.textContent = `"${input}" is NOT a Palindrome `;
    result.style.color = "red";
  }
}

