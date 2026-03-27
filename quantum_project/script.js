let step = 0;
let type = "";

function nextStep() {

  let algo = document.getElementById("algorithmSelect").value;


  if (algo === "deutsch" && step >= 5) return;
  if (algo === "grover" && step >= 4) return;

  step++;

  document.getElementById("stepIndicator").innerText = "Step: " + step;


  if (algo === "deutsch") {

    if (step == 1) {
      document.getElementById("stateText").innerText = "Step 1: Initial State |0⟩";
      document.getElementById("explanationText").innerText = "Qubit starts in initial state |0⟩";
    }

    else if (step == 2) {
      document.getElementById("stateText").innerText = "Step 2: Hadamard (Superposition)";
      document.getElementById("explanationText").innerText = "Hadamard gate creates superposition";
    }

    else if (step == 3) {
      if (Math.random() > 0.5) {
        type = "CONSTANT";
      } else {
        type = "BALANCED";
      }

      document.getElementById("stateText").innerText = "Step 3: Oracle Applied";
      document.getElementById("explanationText").innerText = "Oracle encodes the function";
    }

    else if (step == 4) {
      document.getElementById("stateText").innerText = "Step 4: Final Hadamard";
      document.getElementById("explanationText").innerText = "Interference extracts information";
    }

    else if (step == 5) {
      document.getElementById("stateText").innerText = "Step 5: Measurement";
      document.getElementById("resultText").innerText = "Function is " + type;
      document.getElementById("explanationText").innerText = "Measurement reveals result";
    }
  }

  else if (algo === "grover") {

    if (step == 1) {
      document.getElementById("stateText").innerText = "Step 1: Initialize Superposition";
      document.getElementById("explanationText").innerText = "All states are equally probable";
    }

    else if (step == 2) {
      document.getElementById("stateText").innerText = "Step 2: Apply Oracle";
      document.getElementById("explanationText").innerText = "Target state is marked";
    }

    else if (step == 3) {
      document.getElementById("stateText").innerText = "Step 3: Amplitude Amplification";
      document.getElementById("explanationText").innerText = "Probability of correct state increases";
    }

    else if (step == 4) {
      document.getElementById("stateText").innerText = "Step 4: Measurement";
      document.getElementById("resultText").innerText = "Target state found";
      document.getElementById("explanationText").innerText = "Measurement gives the correct answer";
    }
  }
}

function reset() {
  step = 0;
  type = "";

  document.getElementById("stateText").innerText = "Initial State";
  document.getElementById("resultText").innerText = "-";
  document.getElementById("explanationText").innerText = "-";
  document.getElementById("stepIndicator").innerText = "Step: 0";
}

function autoRun() {
  reset();

  let algo = document.getElementById("algorithmSelect").value;
  let maxSteps = (algo === "grover") ? 4 : 5;

  let i = 0;

  let interval = setInterval(() => {
    nextStep();
    i++;

    if (i >= maxSteps) clearInterval(interval);
  }, 1000);
}