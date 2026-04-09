(function main(l, reverse) {
    function fibonacci(length) {     
        if(l <= 0) return [];
        if(l === 1) return [0];
        if(l === 2) return [0, 1];

        const numbers = [0, 1];

        for (let i = 0; i < (length - 2); i++) {
            numbers.push(numbers[numbers.length - 1] + numbers[numbers.length - 2])
        }

        return numbers
    }

    if(typeof l === "number") console.log(reverse ? fibonacci(l).reverse() : fibonacci(l));
    else throw new TypeError("Invalid Data-Type. Expected number or an array of numbers. Instead received: " + typeof l);
})(20)