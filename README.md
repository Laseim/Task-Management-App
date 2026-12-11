##How It Works

Tasks are stored as JavaScript objects inside an array. When a user creates a task, the new object is added to the array and displayed dynamically on the page.

The application uses JSON.stringify() to save task data in Local Storage and JSON.parse() to retrieve saved tasks when the page loads.

The application also checks task deadlines and displays an Overdue status when a task's deadline has passed and it has not been completed.

##Reflection

# Project Reflection

Developing the Task Tracker application was a great learning experience that helped me strengthen my JavaScript skills. One of the biggest challenges I faced was 
managing task data and making sure the task list updated correctly whenever a task was added or its status changed. Another challenge was implementing Local Storage 
so that tasks would remain saved after refreshing the browser. Filtering tasks by category and status, along with automatically identifying overdue tasks, 
also required careful attention to the application logic. To overcome these challenges, I broke the project into smaller steps, tested each function individually,
and used methods such as foreach(), filter(), and find() to manage and update task objects. I also used JSON.stringify() and JSON.parase() to store and retrieve task data.
If I had more time, I would improve the application by adding edit and delete functionality, task priority levels, and a search feature. I would also improve the overall user interface and add more responsive design features.
