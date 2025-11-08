//130152
// Controller with Reliable Fine Control
// A/B buttons = fine turns, Direction buttons = normal movement

// PIN CONFIGURATION - Change these based on your button layout
const FORWARD_PIN = DigitalPin.P13
const BACKWARD_PIN = DigitalPin.P20
const LEFT_PIN = DigitalPin.P15
const RIGHT_PIN = DigitalPin.P2

radio.setGroup(1)
radio.setTransmitPower(7)

// Quick startup
basic.showIcon(IconNames.SmallSquare)
basic.clearScreen()

// Initialize pins with pull-up resistors
pins.setPull(FORWARD_PIN, PinPullMode.PullUp)
pins.setPull(BACKWARD_PIN, PinPullMode.PullUp)
pins.setPull(LEFT_PIN, PinPullMode.PullUp)
pins.setPull(RIGHT_PIN, PinPullMode.PullUp)

// Speed control variables
let currentSpeed = 40
let maxSpeed = 100
let minSpeed = 40
let speedIncrement = 1
let maxSpinSpeed = 40

// Button state tracking for single pulse on press
let leftPressed = false
let rightPressed = false
let microTurnSent = false

// Idle animation
let idleCounter = 0

// A button = micro turn left
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(5001)  // Micro left
    basic.showLeds(`
        . . # . .
        . # . . .
        # # # # #
        . # . . .
        . . # . .
        `)
    basic.pause(100)
})

// B button = micro turn right  
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(6001)  // Micro right
    basic.showLeds(`
        . . # . .
        . . . # .
        # # # # #
        . . . # .
        . . # . .
        `)
    basic.pause(100)
})

// A+B together = show speed
input.onButtonPressed(Button.AB, function () {
    let speedPercent = Math.round((currentSpeed / maxSpeed) * 100)
    basic.showNumber(speedPercent)
    basic.pause(1000)
})

basic.forever(function () {
    let commandSent = false

    // Forward - normal behavior
    if (pins.digitalReadPin(FORWARD_PIN) == 0) {
        if (currentSpeed < maxSpeed) currentSpeed += speedIncrement
        radio.sendNumber(1000 + currentSpeed)
        basic.showArrow(ArrowNames.North)
        commandSent = true
        idleCounter = 0
    }
    // Backward - normal behavior
    else if (pins.digitalReadPin(BACKWARD_PIN) == 0) {
        if (currentSpeed < maxSpeed) currentSpeed += speedIncrement
        radio.sendNumber(2000 + currentSpeed)
        basic.showArrow(ArrowNames.South)
        commandSent = true
        idleCounter = 0
    }
    // Left - first press = micro, hold = spin
    else if (pins.digitalReadPin(LEFT_PIN) == 0) {
        if (!leftPressed) {
            // First detection of press - send micro turn
            if (!microTurnSent) {
                radio.sendNumber(5001)  // Micro left
                basic.showLeds(`
                    . . # . .
                    . # . . .
                    # . . . .
                    . # . . .
                    . . # . .
                    `)
                microTurnSent = true
                commandSent = true
            }
            leftPressed = true
        } else {
            // Been pressed for a while - continuous turn
            let spinSpeed = Math.min(currentSpeed, maxSpinSpeed)
            radio.sendNumber(3000 + spinSpeed)
            basic.showArrow(ArrowNames.West)
            commandSent = true
        }
        idleCounter = 0
    } else {
        leftPressed = false
        if (!pins.digitalReadPin(RIGHT_PIN)) microTurnSent = false
    }

    // Right - first press = micro, hold = spin
    if (pins.digitalReadPin(RIGHT_PIN) == 0) {
        if (!rightPressed) {
            // First detection of press - send micro turn
            if (!microTurnSent) {
                radio.sendNumber(6001)  // Micro right
                basic.showLeds(`
                    . . # . .
                    . . . # .
                    . . . . #
                    . . . # .
                    . . # . .
                    `)
                microTurnSent = true
                commandSent = true
            }
            rightPressed = true
        } else {
            // Been pressed for a while - continuous turn
            let spinSpeed = Math.min(currentSpeed, maxSpinSpeed)
            radio.sendNumber(4000 + spinSpeed)
            basic.showArrow(ArrowNames.East)
            commandSent = true
        }
        idleCounter = 0
    } else {
        rightPressed = false
        if (!pins.digitalReadPin(LEFT_PIN)) microTurnSent = false
    }

    // No button pressed - send stop
    if (!commandSent) {
        radio.sendNumber(9999)
        currentSpeed = minSpeed

        // Idle animation
        idleCounter++
        if (idleCounter == 10) {
            basic.showIcon(IconNames.SmallHeart)
        } else if (idleCounter == 20) {
            basic.clearScreen()
            idleCounter = 0
        }
    }

    basic.pause(30)
})