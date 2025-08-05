function trainLinearRegression(x, y, learning_rate = 0.01, epochs = 1000) {
    //y = mx + b
    let m = 0; 
    let b = 0;

    const n = x.length;
    for (let epoch = 0; epoch < epochs; epoch++) {
        let diffM = 0;
        let diffB = 0;
        
        for(let i =0;i < n;i++){
            const yPredic = m * x[i] + b;
            const err = y[i]-yPredic;

            diffM = diffM+ (-2)*x[i]*err;
            diffB = diffB+(-2)*err;
        }

        //updating epoch
        m = m-(diffM/n)*learning_rate;
        b = b-(diffB/n)*learning_rate;
        console.log(m,' ',b)
    }

    return {
        m:m,b:b
    }
}

function predict(xArray, m, b) {
    const result = [];
    for (let i = 0; i < xArray.length; i++) {
        const yPred = m * xArray[i] + b;
        result.push(yPred);
    }
    return result;
}

//y=2x+noise
const months = [1,2,3,4,5,6,7,8,9,10,11,12];
const bills = [320,310,330,340,350,360,370,365,380,390,400,410];
const { m, b } = trainLinearRegression(months, bills, 0.001, 10000);
console.log(`Model: y = ${m.toFixed(2)}x + ${b.toFixed(2)}`);

const nextMonthPrediction = predict([13], m, b);
console.log(`Predicted bill for month 13: ${nextMonthPrediction[0].toFixed(2)}`);