(async function show(e) {

  try {
    // Sending GET request to backend to fetch all users
    const res = await axios.get("http://localhost:3000/users");
    
    // Extracting users data from response
    const users = res.data;

    // Creating new array where we calculate total expense for each user
    const sorted = users.map(user => {
      
      let total = 0; // Variable to store total expense of one user
      
      // Looping through each expense of the user
      user.Expenses.forEach(item => {
        // Converting expense to number and adding to total
        total += parseInt(item.expense);
      });

      // Adding new property "totalExpense" inside user object
      user.totalExpense = total;

      // Returning updated user object
      return user;
    });

    // Sorting users in descending order (highest expense first)
    sorted.sort((a, b) => b.totalExpense - a.totalExpense);

    // Getting table body element from HTML
    const tbody = document.getElementById("leaderboardBody");
    
    // Clearing old table data before inserting new rows
    tbody.innerHTML = "";

    // Looping through sorted users to display in table
    sorted.forEach(user => {
      
      // Creating new table row
      const tr = document.createElement("tr");

      // Adding name and total expense inside row
      tr.innerHTML = `
    <td>${user.name}</td>
    <td>₹${user.totalExpense}</td>
  `;

      // Appending row into table body
      tbody.appendChild(tr);

    });

  } catch (err) {
    // If any error happens, print it in console
    console.log(err);
  }
})();