const form = document.getElementById("todo-form");
        const input = document.getElementById("todo-input");
        const todolist = document.getElementById("todo-list");

        form.addEventListener("submit", function(e) {
            e.preventDefault();
            
            const text = input.value.trim();
            if (text === "") {
                alert("❌ Please enter a task");
                return;
            }
            
            // Create list item
            const li = document.createElement("li");
            
            // Create span for the task text
            const taskSpan = document.createElement("span");
            taskSpan.textContent = text;
            
            // Create delete button
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "❌";
            deleteBtn.classList.add("delete-btn");
            deleteBtn.type = "button";
            
            // Add click event to delete button
            deleteBtn.addEventListener("click", function() {
                li.remove();
            });
            
            // Append span and button to list item
            li.appendChild(taskSpan);
            li.appendChild(deleteBtn);
            
            // Add list item to todo list
            todolist.appendChild(li);
            
            // Clear input
            input.value = "";
        });

        // Add delete functionality to existing tasks
        document.addEventListener("click", function(e) {
            if (e.target.classList.contains("delete-btn")) {
                e.target.parentElement.remove();   }
        });   