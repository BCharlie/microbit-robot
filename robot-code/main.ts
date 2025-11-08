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

// Horn tunes
const hornTunes = [
    "C5:4 D5:4 E5:4",
    "E5:4 D5:4 C5:8",
    "C5:4 C5:4 G5:4 G5:4",
    "C5:8 E5:8 G5:8"
]

basic.clearScreen()

// Radio receive handler - applies state immediately
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 0) {
        // STOP state
        TPBot.stopCar()
    } else if (receivedNumber == 1) {
        // FORWARD state
        TPBot.setWheels(normalSpeed, normalSpeed)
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
        // HORN command
        let tuneIndex = Math.randomRange(0, hornTunes.length - 1)
        music.playTone(262, music.beat(BeatFraction.Whole))
    }
})

// Ultrasonic safety - auto-stop if obstacle too close
basic.forever(function () {
    let distance = TPBot.sonarReturn(TPBot.SonarUnit.Centimeters)
    if (distance > 0 && distance < 15) {
        TPBot.stopCar()
        basic.pause(500)
    }
    basic.pause(100)
})
