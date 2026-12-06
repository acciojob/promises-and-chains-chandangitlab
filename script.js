//your JS code here. If required.
document.getElementById("voteForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const age = document.getElementById("age").value.trim();
  const name = document.getElementById("name").value.trim();

  if (age === "" || name === "") {
    alert("Please enter valid details.");
    return;
  }

  const checkVotingEligibility = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Number(age) > 18) {
        resolve(`Welcome, ${name}. You can vote.`);
      } else {
        reject(`Oh sorry ${name}. You aren't old enough.`);
      }
    }, 4000);
  });

  checkVotingEligibility
    .then((message) => {
      alert(message);
    })
    .catch((error) => {
      alert(error);
    });
});