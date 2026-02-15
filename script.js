const VOLTAGE = 240; // Kenya standard voltage

let appliances = [];

// Predefined appliance database (typical watt usage)
const applianceDatabase = {
  "TV": 120,
  "Fridge": 200,
  "Electric Kettle": 2000,
  "Microwave": 1500,
  "Laptop": 65,
  "Iron Box": 1200,
  "Fan": 75,
  "Lights (LED)": 10,
  "Router": 15,
  "Washing Machine": 500
};

function addAppliance() {
  const device = document.getElementById("deviceSelect").value;
  const hours = parseFloat(document.getElementById("applianceHours").value);

  if (!device || !hours || hours <= 0) {
    alert("Please select device and enter valid hours.");
    return;
  }

  const power = applianceDatabase[device];
  const current = power / VOLTAGE; // I = P / V

  appliances.push({ device, power, hours, current });

  updateApplianceList();
}

function updateApplianceList() {
  const list = document.getElementById("applianceList");
  list.innerHTML = "";

  appliances.forEach(app => {
    const li = document.createElement("li");
    li.textContent = `${app.device} - ${app.power}W | ${app.hours} hrs/day | ${app.current.toFixed(2)}A`;
    list.appendChild(li);
  });
}

function calculate() {
  const totalUnits = parseFloat(document.getElementById("totalUnits").value);
  const costPerUnit = parseFloat(document.getElementById("costPerUnit").value);

  if (!totalUnits || !costPerUnit) {
    alert("Enter total units and cost per kWh.");
    return;
  }

  let totalDailyKwh = 0;

  appliances.forEach(app => {
    totalDailyKwh += (app.power * app.hours) / 1000;
  });

  if (totalDailyKwh === 0) {
    alert("Add at least one appliance.");
    return;
  }

  const dailyCost = totalDailyKwh * costPerUnit;
  const daysRemaining = totalUnits / totalDailyKwh;

  document.getElementById("dailyConsumption").textContent =
    `Daily Consumption: ${totalDailyKwh.toFixed(2)} kWh`;

  document.getElementById("dailyCost").textContent =
    `Daily Cost: ${dailyCost.toFixed(2)} KES`;

  document.getElementById("daysRemaining").textContent =
    `Estimated Days Remaining: ${daysRemaining.toFixed(1)} days`;
}
