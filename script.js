const btn = document.getElementById('btn');
const header = document.getElementById('header');
function show() {
    const grade = document.getElementById('grade').value;

    if (grade >= 90 && grade <= 100) {
        header.innerHTML = 'Excellent ⭐️⭐️⭐️';
        header.style.cssText = `
        background-color: #F0FBEA;
        padding: 10px;
        text-align: center;
        border-radius: 5px;
        font-size:22px;
        color:#2E9D5B;


    `;

    }
    else if (grade >= 75 && grade <= 89) {
        header.innerHTML = 'Very Good ⭐️⭐️';
        header.style.cssText = `
        background-color: #F0FBEA;
        padding: 10px;
        text-align: center;
        border-radius: 5px;
        font-size:22px;
        color:#3DAA5B;


    `;

    }
    else if (grade >= 50 && grade <= 74) {
        header.innerHTML = 'Pass ⭐️';
        header.style.cssText = `
        background-color: #F0FBEA;
        padding: 10px;
        text-align: center;
        border-radius: 5px;
        font-size:22px;
        color:#D99A00;


    `;
    }
    else if (grade >= 0 && grade <= 49) {
        header.innerHTML = 'Fail ❌';
        header.style.cssText = `
        background-color: #F0FBEA;
        padding: 10px;
        text-align: center;
        border-radius: 5px;
        font-size:22px;
        color:#E04F5F;


    `;
    }
    else {
        header.innerHTML = 'Invalid Grade ⚠️';
        header.style.cssText = `
        background-color: #F0FBEA;
        padding: 10px;
        text-align: center;
        border-radius: 5px;
        font-size:22px;
        color:#D94A4A;


    `;
    }

}