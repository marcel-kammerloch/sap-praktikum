((w, p) => {
    !!w && w["console"].log("code" + " is running");

    const param = (new URLSearchParams(w.location.search)).get(p);

    if(param && param === "calc") {
        const d = document;
        d.querySelector("#main").innerHTML = 
        `
            <div class="flex flex-col gap-6">
                <div class="flex w-full justify-evenly px-8">
                    <div>
                        <label htmlFor="number1">Zahl 1</label>
                        <br>
                        <input type="number" value="1" id="number1" class="outline mt-2">
                    </div>
                    <div>
                        <label htmlFor="number1">Zahl 2</label>
                        <br>
                        <input type="number" value="2" id="number2" class="outline mt-2">
                    </div>
                </div>
                <div class="w-full flex justify-center items-center mt-4">
                    <button class="py-4 bg-gray-400 text-xl rounded-full w-sm cusor-pointer transition hover:bg-gray-400/80" id="calcBtn">Berechne</button>
                </div>
                <p class="text-xl">Ergebnis: <span id="result"></span></p>
            </div>
        `

        const btn = d.querySelector("#calcBtn");
        btn.addEventListener("click", (e) => {
            e.target.innerText="Berechne ...";
            setTimeout(() => {
                const num1 = parseInt(d.getElementById("number1").value)
                const num2 = parseInt(d.getElementById("number2").value)

                d.getElementById("result").innerHTML = 
                `
                <br><span>${num1} + ${num2} = ${num1 + num2}</span>
                <br><span>${num1} - ${num2} = ${num1 - num2}</span>
                <br><span>${num1} * ${num2} = ${num1 * num2}</span>
                <br><span>${num1} / ${num2} = ${num1 / num2}</span>
                <br><span>${num1} mod ${num2} = ${num1 % num2}</span>
                <br><span>${num1} pot ${num2} = ${num1 ** num2}</span>
                `
                e.target.innerText = "Berechnet!"
            }, 2000)
        })
    }

    if(param && param === "schaltjahr") {
        const d = document;
        d.querySelector("#main").innerHTML = 
        `
            <div class="flex flex-col gap-6">
                <div>
                    <label htmlFor="number1">Jahr</label>
                    <br>
                    <!-- <input type="date" required id="date" class="outline mt-2"> -->
                    <input type="number" min="1500" max="2999" step="1" value="2026" id="date" class="outline mt-2"/>
                </div>
                <div class="w-full flex justify-center items-center mt-4">
                    <button class="py-4 bg-gray-400 text-xl rounded-full w-sm cusor-pointer transition hover:bg-gray-400/80" id="calcBtn">Teste Jahr</button>
                </div>
                <p class="text-xl">Ist Schaltjahr?: <span id="result"></span></p>
            </div>
        `

        const btn = d.querySelector("#calcBtn");
        btn.addEventListener("click", (e) => {
            e.target.innerText="Teste ...";
            setTimeout(() => {
                const date = d.getElementById("date").value
                const year = (new Date(date)).getFullYear()
                const isLeapYear = (year % 4 === 0) && (year % 400 === 0 || year % 100 !== 0);
                d.getElementById("result").innerText = isLeapYear ? "Ja!" : "Nein!"
                e.target.innerText = "Nochmal Testen"
            }, 2000)
        })
    }

    if(param && param === "lotto") {
        const d = document;
        const start = 1_000_000; // 1 Mio
        const gap = 5; // in Jahren (e.g. 5 Jahre)
        const rate = 10 / 100; // Zinssatz
        let profit = start

        for (let i = 0; i < gap; i++) {
            profit = profit * (1 + rate);
        }

        d.querySelector("#main").innerHTML = 
        `
            <p class="text-xl">Lottogewinn Am Anfang: ${start.toLocaleString("de-DE")} €</p>
            <p class="text-xl">Nach ${gap} Jahren hat sich der Gewinn zu ${Math.round(profit).toLocaleString("de-DE")} € vermehrt</p>
        `
    }
})(window, "test")
