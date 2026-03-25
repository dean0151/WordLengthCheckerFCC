// ============================
// 🔍 FUNCTION: FIND LONGEST WORD LENGTH
// ============================
// PURPOSE:
// Return the length of the longest word in a sentence
//
// MENTAL MODEL:
// string → split → loop → compare → track → return

function findLongestWordLength(string) {

  // ============================
  // ✂️ STEP 1: SPLIT STRING INTO WORDS
  // ============================
  // .split(" ") breaks the sentence into an array of words
  // It uses spaces as "cut points"
  // Example:
  // "The quick brown fox" → ["The", "quick", "brown", "fox"]
  const splitString = string.split(" ");

  // ============================
  // 🏆 STEP 2: CREATE TRACKING VARIABLE
  // ============================
  // Use 'let' because this value will be UPDATED during the loop
  // Start at 0 so any word length will beat it
  let currentChampion = 0;

  // ============================
  // 🔁 STEP 3: LOOP THROUGH WORDS
  // ============================
  // for...of gives us each VALUE directly (each word)
  // We don’t need indexes like [i] here
  for (const word of splitString) {

    // ============================
    // ⚖️ STEP 4: COMPARE LENGTHS
    // ============================
    // Check if current word is longer than our current champion
    if (word.length > currentChampion) {

      // If it is, update the champion
      currentChampion = word.length;
    }
  }

  // ============================
  // 🏁 STEP 5: RETURN RESULT
  // ============================
  // Return the longest word length found
  return currentChampion;
}

// ============================
// 🧪 TEST CALL (no output yet)
// ============================
// This runs the function but doesn’t display anything
findLongestWordLength("The quick brown fox jumped over the lazy dog");

// ============================
// 🖥️ OUTPUT TO CONSOLE
// ============================
// console.log displays the returned value
console.log(
  findLongestWordLength("The quick brown fox jumped over the lazy dog")
); // → 6