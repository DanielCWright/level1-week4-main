const activityName = "Space observation";
const capacity = 10;
const registered = 9;
const seatsLeft = capacity - registered;
const hasSeats = seatsLeft !== 0;

console.log(activityName);
if (hasSeats) {
  console.log("A seat is available.");
} else {
  console.log("The activity is full.");
}
// i should have used > but i wanted to ^
// :D my solution fails when registered >
// capacity. it would falsely say seat 
// available. "if" you only walk down one 
// path at a fork in the road, "else" you
// may never know the other path...(^.^)'