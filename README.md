# Handling Deletion in Mongoose

This project demonstrates **how to handle cascading deletion in MongoDB using Mongoose middleware**.
When a **Customer** document is deleted, all **Order documents associated with that customer** are automatically deleted using **Mongoose post middleware**.

This is a common backend pattern used to maintain **data consistency between related collections**.

---

# 📌 Project Overview

In many applications, documents are related to each other.
For example:

* A **Customer** can have multiple **Orders**
* Orders are stored as **ObjectId references** inside the Customer document

When the customer is deleted, their related orders should also be removed to avoid **orphan documents**.

This project solves that problem using **Mongoose middleware**.

---

# 🛠️ Tech Stack

* **Node.js**
* **MongoDB**
* **Mongoose**

---

# 📂 Project Structure

```
Handling-Deletion-in-Mongoose
│
├── Models
│   └── customer.js        # Contains schemas, middleware, and deletion logic
│
├── node_modules           # Installed dependencies
│
├── package.json           # Project configuration and dependencies
├── package-lock.json
├── .gitignore
│
└── README.md              # Project documentation
```

---

# ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/your-repository-name.git
```

### 2️⃣ Navigate to the project folder

```bash
cd your-repository-name
```

### 3️⃣ Install dependencies

```bash
npm install
```

This will install **Mongoose and other dependencies**.

---

# 🗄️ Database Connection

The project connects to a local MongoDB database:

```
mongodb://127.0.0.1:27017/DeletionHandlingDemo
```

Make sure **MongoDB is running locally** before executing the project.

---

# 🧠 Database Schemas

## Order Schema

Stores individual orders.

```javascript
const orderSchema = new Schema({
    item: String,
    price: Number
});
```

---

## Customer Schema

Stores customer information and references to orders.

```javascript
const customerSchema = new Schema({
    name: String,
    orders: [
        {
            type: Schema.Types.ObjectId,
            ref: "Order"
        }
    ]
});
```

Each customer stores **Order IDs as references**.

---

# 🔄 Middleware for Cascading Deletion

A **post middleware** runs after a customer is deleted.

```javascript
customerSchema.post("findOneAndDelete", async (customer) => {
    if(customer.orders.length){
        await Order.deleteMany({ _id: { $in: customer.orders } });
    }
});
```

### What happens here

1. A customer is deleted
2. The middleware runs automatically
3. It retrieves the list of order IDs associated with that customer
4. It deletes all matching orders using `deleteMany`

This ensures **no unused orders remain in the database**.

---

# ▶️ Running the Project

Run the script using Node.js:

```bash
node Models/customer.js
```

---

# 🧾 Example Output

```
Connection Successful!!!
IN POST MW
{ acknowledged: true, deletedCount: 2 }
```

This means:

* Customer was deleted
* Middleware executed
* Related orders were removed successfully

---

# 📚 Concepts Demonstrated

* MongoDB document relationships
* Mongoose schemas and models
* ObjectId references
* Mongoose middleware
* Cascading deletion
* Async/await database operations

---

# 🚀 Possible Improvements

Some future enhancements could include:

* Adding **Express.js API endpoints**
* Implementing **full CRUD operations**
* Creating **separate files for models**
* Adding **input validation**
* Building a **REST API for customers and orders**

---

# 👩‍💻 Author

**Anusha Reddi**  
Computer Science Engineering Student  
Learning **Backend Development, Node.js, and MongoDB**
