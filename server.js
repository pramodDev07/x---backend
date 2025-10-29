const express = require('express');
const cors = require('cors');
const { default: mongoose } = require('mongoose');
const authRouter = require('./routes/auth');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.use('/api/auth', authRouter);

app.get('/', (req, res) => {
  console.log('Received a request at /');
})

main().catch(err => console.log(err));
async function main() {
  try {
    // await mongoose.connect('mongodb://127.0.0.1:27017/XDatabase', { useNewUrlParser: true, useUnifiedTopology: true });
    await mongoose.connect('mongodb://127.0.0.1:27017/XDatabase');
    console.log('Connected to MongoDB successfully');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
}

app.listen(PORT, () => {

  console.log(`Server is running on http://localhost:${PORT}`);
})