let numbers = [];

function sortArray(numbers, order = 'asc') {
    const sortedArray = [...numbers];
    
    if (order === 'asc') {
        sortedArray.sort((a, b) => a - b);
    } else if (order === 'desc') {
        sortedArray.sort((a, b) => b - a);
    } else {
        console.warn(`Invalid order parameter: "${order}". Using default "asc" order.`);
        sortedArray.sort((a, b) => a - b);
    }
    
    return sortedArray;
}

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

function displayArray(title, array, className = 'array-display') {
    const outputDiv = document.getElementById('output');
    const div = document.createElement('div');
    div.className = className;
    div.innerHTML = `<strong>${title}:</strong> [${array.join(', ')}]`;
    outputDiv.appendChild(div);
    
    const visualDiv = document.createElement('div');
    visualDiv.className = 'array-visual';
    array.forEach(item => {
        const span = document.createElement('span');
        span.className = 'array-item' + (className.includes('sorted') ? ' sorted' : '');
        span.textContent = item;
        visualDiv.appendChild(span);
    });
    outputDiv.appendChild(visualDiv);
}

function clearOutput() {
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = '';
}

function resetProgram() {
    numbers = [];
    clearOutput();
    displayMessage('🔄 Program has been reset. Click "Enter Numbers" to start again.', 'success');
}

async function startProgram() {
    clearOutput();
    numbers = [];
    
    displayMessage('🎯 Starting Interactive Array Sorter...', 'user-input');
    displayMessage('Please enter numbers one by one. Type "done" when finished.', 'user-input');

    try {
        let userInput;
        let numberCount = 0;
        
        while (true) {
            userInput = prompt(`Enter number ${numberCount + 1} (or type "done" to finish):`);
            
            if (userInput === null) {
                displayMessage('❌ Program cancelled by user.', 'error');
                return;
            }
            
            if (userInput.toLowerCase() === 'done') {
                if (numbers.length === 0) {
                    displayMessage('⚠️ Please enter at least one number before finishing.', 'error');
                    continue;
                }
                displayMessage('✅ Finished entering numbers.', 'success');
                break;
            }
            
            const number = parseFloat(userInput);
            
            if (!isNaN(number)) {
                numbers.push(number);
                numberCount++;
                displayMessage(`✓ Added number: ${number}`, 'user-input');
                displayArray('Current Array', numbers);
            } else {
                displayMessage(`❌ Invalid input: "${userInput}". Please enter a valid number.`, 'error');
            }
        }

        displayArray('Final Array', numbers);

        let orderInput;
        while (true) {
            orderInput = prompt('Enter sorting order ("asc" for ascending, "desc" for descending):');
            
            if (orderInput === null) {
                displayMessage('❌ Program cancelled by user.', 'error');
                return;
            }
            
            orderInput = orderInput.toLowerCase();
            
            if (orderInput === 'asc' || orderInput === 'desc') {
                break;
            } else {
                displayMessage(`❌ Invalid order: "${orderInput}". Please enter "asc" or "desc".`, 'error');
            }
        }

        displayMessage(`🎯 Sorting order selected: ${orderInput}`, 'success');

        const sortedNumbers = sortArray(numbers, orderInput);
        
        displayMessage('✨ Sorting Results:', 'result');
        displayArray('Original Array', numbers);
        displayArray('Sorted Array', sortedNumbers, 'array-display sorted');

        displayMessage(`🎉 Array successfully sorted in ${orderInput === 'asc' ? 'ascending' : 'descending'} order!`, 'success');

    } catch (error) {
        displayMessage(`💥 An error occurred: ${error.message}`, 'error');
    }
}

function testWithPredefinedArray() {
    clearOutput();
    const testArrays = [
        [5, 2, 8, 1, 9],
        [10, -5, 0, 15, -2],
        [3.14, 1.5, 2.71, 0.5],
        [7, 7, 3, 3, 1, 1]
    ];
    
    const randomArray = testArrays[Math.floor(Math.random() * testArrays.length)];
    numbers = [...randomArray];
    
    displayMessage('🧪 Testing with predefined array:', 'user-input');
    displayArray('Test Array', numbers);
    
    displayMessage('🔍 Testing both sorting orders:', 'result');
    
    const ascSorted = sortArray(numbers, 'asc');
    displayArray('Ascending Order', ascSorted, 'array-display sorted');
    
    const descSorted = sortArray(numbers, 'desc');
    displayArray('Descending Order', descSorted, 'array-display sorted');
}

displayMessage('👋 Welcome to Interactive Array Sorter!', 'user-input');