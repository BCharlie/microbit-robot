// Robot Receiver - State Listener Pattern
// Listens for continuous state broadcasts and reacts immediately

radio.setGroup(1)

// Speed settings
let normalSpeed = 80
let turnSpeed = 30
let microTurnDuration = 50  // ms for micro turn pulse

// Headlight colors (Red, Orange, Yellow, Green, Cyan, Blue, Purple)
const headlightColors = [
    0xFF0000,  // Red
    0xFF4500,  // Orange
    0xFFFF00,  // Yellow
    0x00FF00,  // Green
    0x00FFFF,  // Cyan
    0x0000FF,  // Blue
    0x9B30FF   // Purple
]

// Ultrasonic safety - maintain stable distance reading
let currentDistance = 500  // Start with max distance

function updateDistance() {
    let reading = TPBot.sonarReturn(TPBot.SonarUnit.Centimeters)
    // Only update if we get a valid (non-zero) reading
    if (reading > 0) {
        currentDistance = reading
    }
}

function safeToMoveForward () {
    return currentDistance >= 10
}

// Horn sounds - cycle through built-in sound expressions
let hornIndex = 0

// Track current movement state for ultrasonic monitoring
let isMovingForward = false

// Start with blank screen
basic.clearScreen()

// Radio receive handler - applies state immediately
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 0) {
        // STOP state
        isMovingForward = false
        TPBot.stopCar()
    } else if (receivedNumber == 1) {
        // FORWARD state - only move if safe
        if (safeToMoveForward()) {
            isMovingForward = true
            TPBot.setWheels(normalSpeed, normalSpeed)
        } else {
            isMovingForward = false
        }
    } else if (receivedNumber == 2) {
        // BACKWARD state
        TPBot.setWheels(0 - normalSpeed, 0 - normalSpeed)
    } else if (receivedNumber == 3) {
        // LEFT state (continuous turn)
        TPBot.setWheels(0 - turnSpeed, turnSpeed)
    } else if (receivedNumber == 4) {
        // RIGHT state (continuous turn)
        TPBot.setWheels(turnSpeed, 0 - turnSpeed)
    } else if (receivedNumber == 5) {
        // MICRO LEFT (single pulse)
        TPBot.setWheels(0 - turnSpeed, turnSpeed)
        basic.pause(microTurnDuration)
        TPBot.stopCar()
    } else if (receivedNumber == 6) {
        // MICRO RIGHT (single pulse)
        TPBot.setWheels(turnSpeed, 0 - turnSpeed)
        basic.pause(microTurnDuration)
        TPBot.stopCar()
    } else if (receivedNumber >= 100 && receivedNumber <= 107) {
        // HEADLIGHT commands (100 = off, 101-107 = colors)
        let colorIndex = receivedNumber - 100
        if (colorIndex == 0) {
            TPBot.headlightClose()
        } else {
            TPBot.headlightColor(headlightColors[colorIndex - 1])
        }
    } else if (receivedNumber == 200) {
        // HORN command - cycle through sound expressions
        if (hornIndex == 0) {
            soundExpression.giggle.play()
        } else if (hornIndex == 1) {
            soundExpression.happy.play()
        } else if (hornIndex == 2) {
            soundExpression.hello.play()
        } else if (hornIndex == 3) {
            soundExpression.mysterious.play()
        } else if (hornIndex == 4) {
            soundExpression.sad.play()
        } else if (hornIndex == 5) {
            soundExpression.slide.play()
        } else if (hornIndex == 6) {
            soundExpression.soaring.play()
        } else if (hornIndex == 7) {
            soundExpression.spring.play()
        } else if (hornIndex == 8) {
            soundExpression.twinkle.play()
        } else if (hornIndex == 9) {
            soundExpression.yawn.play()
        }
        hornIndex = (hornIndex + 1) % 10
    }
})

// Continuous ultrasonic monitoring
basic.forever(function () {
    // Always update distance reading
    updateDistance()

    // Stop if moving forward and too close
    if (isMovingForward && !safeToMoveForward()) {
        isMovingForward = false
        TPBot.stopCar()
    }
    basic.pause(50)  // Check every 50ms
})

