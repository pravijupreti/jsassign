
let numbers = [];

function displayMessage(message, className = '') {
    const outputDiv = document.getElementById('output');
    const p = document.createElement('p');
    p.textContent = message;
    if (className) {
        p.className = className;
    }
    outputDiv.appendChild(p);
    
    outputDiv.scrollTop = outputDiv.scrollHeight;
    
    console.log(message);
}

function clearOutput() {
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = '';
}

function resetProgram() {
    numbers = [];
    clearOutput();
    displayMessage('Program has been reset. Click "Start Entering Numbers" to begin.');
}

function displayEvenNumbers() {
    const outputDiv = document.getElementById('output');
    const resultDiv = document.createElement('div');
    
    const evenNumbers = [];
    
    for (const number of numbers) {
        if (number % 2 === 0) {
            evenNumbers.push(number);
        }
    }
    
    if (evenNumbers.length > 0) {
        resultDiv.className = 'result';
        resultDiv.innerHTML = '<strong>Even Numbers:</strong>';
        
        const numbersList = document.createElement('div');
        numbersList.className = 'even-numbers-list';
        
        evenNumbers.forEach(evenNumber => {
            const numberItem = document.createElement('div');
            numberItem.className = 'even-number-item';
            numberItem.textContent = evenNumber;
            numbersList.appendChild(numberItem);
        });
        
        resultDiv.appendChild(numbersList);
        displayMessage(`Found ${evenNumbers.length} even number(s) from ${numbers.length} total numbers.`);
    } else {
        resultDiv.className = 'no-even';
        resultDiv.textContent = 'Even Numbers: None';
        displayMessage(`No even numbers found from ${numbers.length} entered numbers.`);
    }
    
    outputDiv.appendChild(resultDiv);
}

async function startProgram() {
    clearOutput();
    numbers = [];
    
    displayMessage('🔢 Starting Even Number Extractor...', 'user-input');
    displayMessage('Enter numbers one by one. Type "done" when finished.', 'user-input');

    try {
        let userInput;
        
        while (true) {
            userInput = prompt('Enter a number (or "done" to finish):');
            
            if (userInput === null) {
                displayMessage('Program cancelled by user.', 'user-input');
                return;
            }
            
            if (userInput.toLowerCase() === 'done') {
                displayMessage('User entered: done', 'user-input');
                break;
            }
            
            const number = parseFloat(userInput);
            
            if (!isNaN(number)) {
                numbers.push(number);
                displayMessage(`✓ Added number: ${number}`, 'user-input');
                
                if (number % 2 === 0) {
                    displayMessage(`🎉 ${number} is an EVEN number!`, 'even-number');
                }
            } else {
                displayMessage(`✗ Invalid input: "${userInput}". Please enter a valid number or "done".`, 'user-input');
            }
        }

        if (numbers.length > 0) {
            displayMessage(`All entered numbers: [${numbers.join(', ')}]`, 'user-input');
        }

        displayEvenNumbers();

    } catch (error) {
        displayMessage(`❌ An error occurred: ${error.message}`, 'user-input');
    }
}
