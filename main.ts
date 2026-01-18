radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 0) {
        poeng += 1
        basic.showNumber(poeng)
    }
})
let poeng = 0
radio.setGroup(222)
