console.log(`Інструкція:
Функція triangle(value1, type1, value2, type2)

Типи:
"leg" - катет
"hypotenuse" - гіпотенуза
"adjacent angle" - прилеглий кут
"opposite angle" - протилежний кут
"angle" - гострий кут
`);

function toRadians(degrees) {
    return degrees * Math.PI / 180;
}

function toDegrees(radians) {
    return radians * 180 / Math.PI;
}

function printResult(a, b, c, alpha, beta) {
    console.log("a = " + a);
    console.log("b = " + b);
    console.log("c = " + c);
    console.log("alpha = " + alpha);
    console.log("beta = " + beta);
}

function triangle(value1, type1, value2, type2) {

    let a, b, c, alpha, beta;

    const allowedTypes = [
        "leg",
        "hypotenuse",
        "adjacent angle",
        "opposite angle",
        "angle"
    ];

    if (!allowedTypes.includes(type1) || !allowedTypes.includes(type2)) {
        console.log("Please read the instruction again.");
        return "failed";
    }

    if (value1 <= 0 || value2 <= 0) {
        console.log("Zero or negative input");
        return "Zero or negative input";
    }

    const input = [
        { value: value1, type: type1 },
        { value: value2, type: type2 }
    ];

    const leg = input.find(item => item.type === "leg");
    const hypotenuse = input.find(item => item.type === "hypotenuse");
    const angle = input.find(item => item.type === "angle");
    const adjacentAngle = input.find(item => item.type === "adjacent angle");
    const oppositeAngle = input.find(item => item.type === "opposite angle");

    if (angle && angle.value >= 90) {
        return "Angle must be acute";
    }

    if (adjacentAngle && adjacentAngle.value >= 90) {
        return "Angle must be acute";
    }

    if (oppositeAngle && oppositeAngle.value >= 90) {
        return "Angle must be acute";
    }

    // Два катети
    if (type1 === "leg" && type2 === "leg") {

        a = value1;
        b = value2;

        c = Math.sqrt(a * a + b * b);

        alpha = toDegrees(Math.atan(a / b));
        beta = 90 - alpha;
    }

    // Катет + гіпотенуза
    else if (leg && hypotenuse) {

        a = leg.value;
        c = hypotenuse.value;

        if (a >= c) {
            return "Leg must be smaller than hypotenuse";
        }

        b = Math.sqrt(c * c - a * a);

        alpha = toDegrees(Math.asin(a / c));
        beta = 90 - alpha;
    }

    // Гіпотенуза + кут
    else if (hypotenuse && angle) {

        c = hypotenuse.value;
        alpha = angle.value;

        a = c * Math.sin(toRadians(alpha));
        b = c * Math.cos(toRadians(alpha));

        beta = 90 - alpha;
    }

    // Катет + протилежний кут
    else if (leg && oppositeAngle) {

        a = leg.value;
        alpha = oppositeAngle.value;

        c = a / Math.sin(toRadians(alpha));
        b = Math.sqrt(c * c - a * a);

        beta = 90 - alpha;
    }

    // Катет + прилеглий кут
    else if (leg && adjacentAngle) {

        a = leg.value;
        beta = adjacentAngle.value;

        alpha = 90 - beta;

        c = a / Math.cos(toRadians(beta));
        b = Math.sqrt(c * c - a * a);
    }

    else {
        console.log("Please read the instruction again.");
        return "failed";
    }

    printResult(a, b, c, alpha, beta);

    return "success";
}
