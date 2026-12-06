
// Array that stores assignment objects
let assignments = [];

// Select HTML elements
const form = document.querySelector("#assignmentForm");
const assignmentList = document.querySelector("#assignmentList");
const assignmentCount = document.querySelector("#assignmentCount");

// Returns the number of completed assignments
function countCompleted() {
    return assignments.filter(function(assignment) {
        return assignment.completed === true;
    }).length;
}

// Adds a new assignment to the array
function addAssignment(event) {
    event.preventDefault();

    const name = document.querySelector("#assignmentName").value.trim();
    const className = document.querySelector("#className").value;
    const dueDate = document.querySelector("#dueDate").value;
    const priority = document.querySelector("#priority").value;

    // Make sure the assignment name is not empty
    if (name === "") {
        alert("Please enter an assignment name.");
        return;
    }

    // Create an assignment object
    const newAssignment = {
        name: name,
        className: className,
        dueDate: dueDate,
        priority: priority,
        completed: false
    };

    assignments.push(newAssignment);

    form.reset();
    displayAssignments();
}

// Displays all assignments on the webpage
function displayAssignments() {
    assignmentList.innerHTML = "";

    assignments.forEach(function(assignment, index) {

        // Create a new list item
        const item = document.createElement("li");

        // Create a completion checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = assignment.completed;
        checkbox.setAttribute("aria-label", "Mark assignment completed");

        checkbox.addEventListener("change", function() {
            toggleCompleted(index);
        });

        // Display the assignment name
        const title = document.createElement("strong");
        title.textContent = assignment.name;
        title.classList.add("assignment-title");

        // Display the class and due date
        const details = document.createElement("p");
        details.textContent = assignment.className +
            " | Due: " + assignment.dueDate;

        // Display the priority level
        const priorityText = document.createElement("p");
        priorityText.textContent = "Priority: " + assignment.priority;
        priorityText.classList.add(assignment.priority.toLowerCase());

        // Create a delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-button");

        deleteButton.addEventListener("click", function() {
            deleteAssignment(index);
        });

        // Change the appearance of completed assignments
        if (assignment.completed === true) {
            item.classList.add("completed");
        }

        // Add elements to the webpage
        item.appendChild(checkbox);
        item.appendChild(title);
        item.appendChild(details);
        item.appendChild(priorityText);
        item.appendChild(deleteButton);

        assignmentList.appendChild(item);
    });

    // Update the assignment counter
    assignmentCount.textContent =
        countCompleted() + " of " +
        assignments.length + " completed";
}

// Marks an assignment as complete or incomplete
function toggleCompleted(index) {
    assignments[index].completed = !assignments[index].completed;
    displayAssignments();
}

// Removes an assignment from the array
function deleteAssignment(index) {
    assignments.splice(index, 1);
    displayAssignments();
}

// Listen for the form submission
form.addEventListener("submit", addAssignment);

// Display the initial assignment list
displayAssignments();
