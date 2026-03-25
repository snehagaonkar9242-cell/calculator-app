const express = require('express');
const app = express();
const path = require('path');

app.use(express.static('public'));


app.use(express.urlencoded({ extended: true }));

const PORT = 8800;


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
    
app.post('/calculate', (req, res) => {
    const number1 = parseFloat(req.body.number1);
    const number2 = parseFloat(req.body.number2);
    const operation = req.body.operation;

let result;

    switch (operation) {
        case 'add':
            result = number1 + number2;
            break;

            case 'subtract':
                result = number1 - number2;
                break;

                case 'multiply':
                    result = number1 * number2;
                    break;

                       case 'divide':
                           result = number2 !== 0 ? number1 / number2 : 'Cannot divide by zero';
                        break;

                        default:
                            result = 'Invalid operation';
                            break;
    }
    res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>Result</title>
  <style>
    body {
      margin: 0;
      font-family: 'Segoe UI', sans-serif;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #2c4fa3 0%, #3f6bbd 40%, #6fa3d6 100%);
    }

    .card {
      width: 350px;
      background:  rgba(255, 255, 255, 0.9);
      padding: 30px;
      border-radius: 15px;
      text-align: center;
      box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25),
    0 10px 20px rgba(0, 0, 0, 0.15);
    }

    .icon {
      width: 50px;
      height: 50px;
      background: #28a745;
      color: white;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      margin: 0 auto 15px;
    }

    h2 {
      margin-bottom: 20px;
      color: #333;
    }

    .result-box {
      background: #f5f7fb;
      padding: 20px;
      border-radius: 10px;
      font-size: 32px;
      font-weight: bold;
      color: #2c4fa3;
      margin-bottom: 20px;
       box-shadow: inset 0 2px 5px rgba(0,0,0,0.08);
    }

    .btn {
      display: block;
      margin-top: 20px;
      padding: 12px;
      background: linear-gradient(135deg, #3f6bbd, #2c4fa3);
      color: white;
      text-decoration: none;
      border-radius: 10px;
      font-size: 16px;
       box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    .btn:hover {
      opacity: 0.9;
    }
  </style>
</head>

<body>

  <div class="card">
    <div class="icon">✔</div>
    <h2>Calculation Result</h2>

    <div class="result-box">
      ${result}
    </div>

    <a href="/" class="btn">⬅ Back</a>
  </div>

</body>
</html>
`);
});

app.listen(PORT, () => {
   console.log(`Server running at http://localhost:${PORT}`);
});