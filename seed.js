const { connectDB, mongoose } = require('./db');
const { User } = require('./Models/User');
const { Task } = require('./Models/Task');

async function main(){
    await connectDB();

    await User.deleteMany([]);
    await Task.deleteMany9([]);

    const users = await User.insertMany([
        { name: "John Doe", email: "doe@example.com", role: "admin" },
        { name: "Faith Audi", email: "faith@example.com" },
    ]);

    await Task.insertMany([
        { title: "Write Propasal", status: "todo", owner: "Alice" },
        { title: "Design Schema", status: "in_progress", owner: "Faith" },
    ]);

    console.log("Data pupulated");
    await mongoose.disconnect();

}

main();