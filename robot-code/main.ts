// TPBot Robot Code - With Fine Control Support
// Handles both continuous movement and micro turns (taps)

radio.setGroup(1)

// Fine control settings - ADJUST THESE
let microTurnSpeed = 25   // Speed for tap turns (lower = smaller turn)
let microTurnTime = 25    // Milliseconds to turn (lower = smaller angle)

// Show robot is ready
basic.showIcon(IconNames.Happy)

// Direct radio handler for immediate response
radio.onReceivedNumber(function (receivedNumber: number) {
    // Decode command and speed from single number
    let command = Math.floor(receivedNumber / 1000)
    let speed = receivedNumber % 1000

    switch (command) {
        case 1:  // Forward
            basic.showArrow(ArrowNames.North)
            TPBot.setWheels(speed, speed)
            break

        case 2:  // Backward
            basic.showArrow(ArrowNames.South)
            TPBot.setWheels(-speed, -speed)
            break

        case 3:  // Left continuous
            basic.showArrow(ArrowNames.West)
            TPBot.setWheels(-speed, speed)
            break

        case 4:  // Right continuous
            basic.showArrow(ArrowNames.East)
            TPBot.setWheels(speed, -speed)
            break

        case 5:  // Micro turn left (tap)
            TPBot.setWheels(-microTurnSpeed, microTurnSpeed)
            basic.showLeds(`
                . . # . .
                . # . . .
                # . . . .
                . # . . .
                . . # . .
                `)
            basic.pause(microTurnTime)
            TPBot.stopCar()
            basic.clearScreen()
            break

        case 6:  // Micro turn right (tap)
            TPBot.setWheels(microTurnSpeed, -microTurnSpeed)
            basic.showLeds(`
                . . # . .
                . . . # .
                . . . . #
                . . . # .
                . . # . .
                `)
            basic.pause(microTurnTime)
            TPBot.stopCar()
            basic.clearScreen()
            break

        case 9:  // Stop (9999)
            TPBot.stopCar()
            basic.clearScreen()
            break
    }
})

// Emergency stop on button A
input.onButtonPressed(Button.A, function () {
    TPBot.stopCar()
    basic.showIcon(IconNames.Skull)
    basic.pause(1000)
    basic.clearScreen()
})

// Test fine control on button B
input.onButtonPressed(Button.B, function () {
    basic.showString("TEST")
    // Test micro turns
    for (let i = 0; i < 4; i++) {
        TPBot.setWheels(-microTurnSpeed, microTurnSpeed)
        basic.pause(microTurnTime)
        TPBot.stopCar()
        basic.pause(200)
    }
    basic.showIcon(IconNames.Happy)
})