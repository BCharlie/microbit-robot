// Button Pin Identifier Program
// Press each button to see which pin it's connected to

// Initialize all pins with pull-up resistors
pins.setPull(DigitalPin.P0, PinPullMode.PullUp)
pins.setPull(DigitalPin.P1, PinPullMode.PullUp)
pins.setPull(DigitalPin.P2, PinPullMode.PullUp)
pins.setPull(DigitalPin.P13, PinPullMode.PullUp)
pins.setPull(DigitalPin.P14, PinPullMode.PullUp)
pins.setPull(DigitalPin.P15, PinPullMode.PullUp)

// Show ready
basic.showIcon(IconNames.Square)
basic.pause(500)
basic.clearScreen()

basic.forever(function () {
    // Check each pin and display which one is pressed

    if (pins.digitalReadPin(DigitalPin.P0) == 0) {
        basic.showString("P0")
        basic.pause(500)
    }

    if (pins.digitalReadPin(DigitalPin.P1) == 0) {
        basic.showString("P1")
        basic.pause(500)
    }

    if (pins.digitalReadPin(DigitalPin.P2) == 0) {
        basic.showString("P2")
        basic.pause(500)
    }

    if (pins.digitalReadPin(DigitalPin.P13) == 0) {
        basic.showString("P13")
        basic.pause(500)
    }

    if (pins.digitalReadPin(DigitalPin.P14) == 0) {
        basic.showString("P14")
        basic.pause(500)
    }

    if (pins.digitalReadPin(DigitalPin.P15) == 0) {
        basic.showString("P15")
        basic.pause(500)
    }

    // Show dot when no button pressed
    if (pins.digitalReadPin(DigitalPin.P0) == 1 &&
        pins.digitalReadPin(DigitalPin.P1) == 1 &&
        pins.digitalReadPin(DigitalPin.P2) == 1 &&
        pins.digitalReadPin(DigitalPin.P13) == 1 &&
        pins.digitalReadPin(DigitalPin.P14) == 1 &&
        pins.digitalReadPin(DigitalPin.P15) == 1) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
    }

    basic.pause(50)
})