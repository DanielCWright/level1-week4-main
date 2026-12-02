// One comparison intentionally disagrees with the stated rule.
const learnerCount = 7;
const kitCount = 7;
const deskIsOpen = true;

if (!deskIsOpen) {
  console.log("The desk is closed.");
} else if (kitCount >= learnerCount) {
  console.log("Enough kits.");
} else {
  console.log("More kits needed.");
}
// the > comparison would call for more 
// kits unnecessarily when the number of 
// learners and kits matched. the code 
// only failed for matching numbers, so
// it looks fine unless the number of 
// learners and kits are equal.
