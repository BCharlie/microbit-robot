// Remote Control - State Broadcasting Pattern
// Continuously broadcasts current button state (no display)

const FORWARD_PIN = DigitalPin.P13
const BACKWARD_PIN = DigitalPin.P0
const LEFT_PIN = DigitalPin.P15
const RIGHT_PIN = DigitalPin.P2
const BUTTON1_PIN = DigitalPin.P14  // Headlights
const BUTTON2_PIN = DigitalPin.P1   // Horn

radio.setGroup(1)
radio.setTransmitPower(7)

// Initialize pins
pins.setPull(FORWARD_PIN, PinPullMode.PullUp)
pins.setPull(BACKWARD_PIN, PinPullMode.PullUp)
pins.setPull(LEFT_PIN, PinPullMode.PullUp)
pins.setPull(RIGHT_PIN, PinPullMode.PullUp)
pins.setPull(BUTTON1_PIN, PinPullMode.PullUp)
pins.setPull(BUTTON2_PIN, PinPullMode.PullUp)

// State values
const STATE_STOP = 0
const STATE_FORWARD = 1
const STATE_BACKWARD = 2
const STATE_LEFT = 3
const STATE_RIGHT = 4
const STATE_MICROLEFT = 5
const STATE_MICRORIGHT = 6

// Special commands
let button1Pressed = false
let button2Pressed = false
let headlightState = 0

// Quick startup - turn off display
basic.clearScreen()

// Micro turns on A/B buttons
input.onButtonPressed(Button.A, function () {
    radio.sendNumber(STATE_MICROLEFT)
})

input.onButtonPressed(Button.B, function () {
    radio.sendNumber(STATE_MICRORIGHT)
})

basic.forever(function () {
    let currentState = STATE_STOP

    // Check button states (priority order)
    if (pins.digitalReadPin(FORWARD_PIN) == 0) {
        currentState = STATE_FORWARD
    } else if (pins.digitalReadPin(BACKWARD_PIN) == 0) {
        currentState = STATE_BACKWARD
    } else if (pins.digitalReadPin(LEFT_PIN) == 0) {
        currentState = STATE_LEFT
    } else if (pins.digitalReadPin(RIGHT_PIN) == 0) {
        currentState = STATE_RIGHT
    }

    // Broadcast current state
    radio.sendNumber(currentState)

    // B1 - Headlights (send special command 100+colorIndex)
    if (pins.digitalReadPin(BUTTON1_PIN) == 0) {
        if (!button1Pressed) {
            headlightState = (headlightState + 1) % 8  // 0-7 (0=off, 1-7=colors)
            radio.sendNumber(100 + headlightState)
            button1Pressed = true
        }
    } else {
        button1Pressed = false
    }

    // B2 - Horn (send special command 200)
    if (pins.digitalReadPin(BUTTON2_PIN) == 0) {
        if (!button2Pressed) {
            radio.sendNumber(200)
            button2Pressed = true
        }
    } else {
        button2Pressed = false
    }

    basic.pause(20)  // Broadcast 50 times per second
})
