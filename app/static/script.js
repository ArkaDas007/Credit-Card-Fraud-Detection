const form = document.getElementById("fraudForm");
const loading = document.getElementById("loading");
const result = document.getElementById("result");
const prediction = document.getElementById("prediction");
const fraudProbability = document.getElementById("fraudProbability");
const sampleButton = document.getElementById("sampleButton");
const advancedButton = document.getElementById("advancedButton");
const advancedFormContainer = document.getElementById("advancedFormContainer");
const samples = {
    sample1: {
        Time: 0,
        V1: -1.3598071336738,
        V2: -0.0727811733098497,
        V3: 2.53634673796914,
        V4: 1.37815522427443,
        V5: -0.338320769942518,
        V6: 0.462387777762292,
        V7: 0.239598554061257,
        V8: 0.0986979012610507,
        V9: 0.363786969611213,
        V10: 0.0907941719789316,
        V11: -0.551599533260813,
        V12: -0.617800855762348,
        V13: -0.991389847235408,
        V14: -0.311169353699879,
        V15: 1.46817697209427,
        V16: -0.470400525259478,
        V17: 0.207971241929242,
        V18: 0.0257905801985591,
        V19: 0.403992960255733,
        V20: 0.251412098239705,
        V21: -0.018306777944153,
        V22: 0.277837575558899,
        V23: -0.110473910188767,
        V24: 0.0669280749146731,
        V25: 0.128539358273528,
        V26: -0.189114843888824,
        V27: 0.133558376740387,
        V28: -0.0210530534538215,
        Amount: 149.62
    },
    sample2: {
        Time: 0,
        V1: 1.19185711131486,
        V2: 0.26615071205963,
        V3: 0.16648011335321,
        V4: 0.448154078460911,
        V5: 0.0600176492822243,
        V6: -0.0823608088155687,
        V7: -0.0788029833323113,
        V8: 0.0851016549148104,
        V9: -0.255425128109186,
        V10: -0.166974414004614,
        V11: 1.61272666105479,
        V12: 1.06523531137287,
        V13: 0.48909501589608,
        V14: -0.143772296441519,
        V15: 0.635558093258208,
        V16: 0.463917041022171,
        V17: -0.114804663102346,
        V18: -0.183361270123994,
        V19: -0.145783041325259,
        V20: -0.0690831352230203,
        V21: -0.225775248033138,
        V22: -0.638671952771851,
        V23: 0.101288021253234,
        V24: -0.339846475529127,
        V25: 0.167170404418143,
        V26: 0.125894532368176,
        V27: -0.0089830991432281,
        V28: 0.0147241691924927,
        Amount: 2.69
    },
    sample3: {
        Time: 406,
        V1: -2.3122265423263,
        V2: 1.95199201064158,
        V3: -1.60985073229769,
        V4: 3.9979055875468,
        V5: -0.522187864667764,
        V6: -1.42654531920595,
        V7: -2.53738730624579,
        V8: 1.39165724829804,
        V9: -2.77008927719433,
        V10: -2.77227214465915,
        V11: 3.20203320709635,
        V12: -2.89990738849473,
        V13: -0.595221881324605,
        V14: -4.28925378244217,
        V15: 0.389724120274487,
        V16: -1.14074717980657,
        V17: -2.83005567450437,
        V18: -0.0168224681808257,
        V19: 0.416955705037907,
        V20: 0.126910559061474,
        V21: 0.517232370861764,
        V22: -0.0350493686052974,
        V23: -0.465211076182388,
        V24: 0.320198198514526,
        V25: 0.0445191674731724,
        V26: 0.177839798284401,
        V27: 0.261145002567677,
        V28: -0.143275874698919,
        Amount: 0.0
    }
};

advancedButton.addEventListener("click", function () {
    advancedFormContainer.classList.toggle("hidden");

    if (advancedFormContainer.classList.contains("hidden")) {
        advancedButton.textContent = "Open Advanced Input";
    } else {
        advancedButton.textContent = "Close Advanced Input";
    }
});

async function predictTransaction(data) {
    loading.classList.remove("hidden");
    result.classList.add("hidden");

    try {

        const response = await fetch("/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const resultData = await response.json();

        if (!response.ok) {
            throw new Error(
                resultData.error || "Prediction failed"
            );
        }

        prediction.textContent = resultData.prediction;
        fraudProbability.textContent = resultData.fraud_prob;
        result.classList.remove("hidden");


    } catch (error) {
        prediction.textContent = "Error";
        fraudProbability.textContent = "";
        result.classList.remove("hidden");

        console.error("Prediction Error:", error);

    } finally {
        loading.classList.add("hidden");
    }
}

sampleButton.addEventListener("click", function () {
    const selectedSample =
        document.querySelector(
            'input[name="sample"]:checked'
        );

    if (!selectedSample) {
        alert("Please select a sample transaction.");
        return;
    }

    const sampleName = selectedSample.value;
    const sampleData = samples[sampleName];

    predictTransaction(sampleData);
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    const data = {};

    formData.forEach(function (value, key) {
        data[key] = parseFloat(value);
    });


    // Send manual input to Flask
    predictTransaction(data);

});