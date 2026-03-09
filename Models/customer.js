//Handling Deletion in Mongoose

const mongoose = require("mongoose");

const Schema = mongoose.Schema;

main()
    .then(() => console.log("Conection Successful!!!"))
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/DeletionHandlingDemo');
}


//Order Schema
const orderSchema = new Schema({
    item : String,
    price : Number
});

//Customer Schema
const customerSchema = new Schema({
    name : String,
    orders : [
        {
            type : Schema.Types.ObjectId, //Specifies that we r using OBJECTID (type of id)
            ref : "Order" //Model we r referring to
        }
    ]
});

customerSchema.post("findOneAndDelete",async (customer) => {
    console.log("IN POST MW");
    if(customer.orders.length){
        let res = await Order.deleteMany({_id : {$in: customer.orders}});
        console.log(res);
    }
});

//Model

const Order = mongoose.model("Order",orderSchema);
const Customer = mongoose.model("Customer",customerSchema);



/*const addCustomer = async () => {
    let c1 = new Customer(
        {
            name : "Pattttyyyy",
        }
    );

    let order1 = await Order.findOne({item : "Biryani" });
    let order2 = await Order.findOne({item : 'Ice-Cream' });

    c1.orders.push(order1);
    c1.orders.push(order2);

    let result = await c1.save();

    console.log(result); 

    /* let c2 = new Customer ({
        name : "Anuu",
    });

    let order = new Order ({
        item : "chicken Fry",
        price : 750
    });

    c2.orders.push(order);

    await order.save();
    await c2.save(); 

    console.log("Added Customer his/her corresponding order"); 
}

addCustomer(); */

// const addOrders = async () => {
//    let result =  await Order.insertMany([
//         {item : "Samosa",price: 50},
//         {item : "Biryani",price: 350},
//         {item : "Ice-Cream",price:200}
//     ]);
//     console.log(result);
// }

//addOrders();

//finding customer
/*const findCustomer = async () => {
    let result = await customerSchema.findOne({}).populate("orders");
    console.log(result[0]);
} */

//Deleting the customer
const removeCustomer = async () => {
    let del = await Customer.findByIdAndDelete('69ae7aeb74e49f18052fd66a');
    console.log(del);
}


removeCustomer();