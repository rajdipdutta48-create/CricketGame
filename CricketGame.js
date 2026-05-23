class CricketGame {
    constructor() {
        this.totalBalls = 6
        this.restart()
    }

    restart() {
        this.score = 0
        this.wickets = 0
        this.balls = 0
        this.target = null
        this.innings = 1
        this.updateDisplay()
        document.getElementById("result").innerText = ""
    }

    play(userRun) {
        if (this.balls >= this.totalBalls || this.wickets >= 2) return

        const outcomes = [0,1,2,4,6,"W"]
        const bowl = outcomes[Math.floor(Math.random()*outcomes.length)]

        this.balls++

        if (bowl === "W") {
            this.wickets++
        } else if (bowl === userRun) {
            this.wickets++
        } else {
            this.score += userRun
        }

        if (this.innings === 2 && this.score > this.target) {
            document.getElementById("result").innerText = "You Win!"
            return
        }

        if (this.balls === this.totalBalls || this.wickets === 2) {
            if (this.innings === 1) {
                this.target = this.score
                this.innings = 2
                this.score = 0
                this.wickets = 0
                this.balls = 0
                document.getElementById("target").innerText = "Target: " + (this.target + 1)
            } else {
                if (this.score > this.target) {
                    document.getElementById   ("result").innerText = "You Win!"
                } else if (this.score === this.target) {
                    document.getElementById("result").innerText = "Match Draw!"
                } else {
                    document.getElementById("result").innerText = "You Lose!"
                }
            }
        }

        this.updateDisplay()
    }

    updateDisplay() {
        document.getElementById("score").innerText = "Score: " + this.score + "/" + this.wickets
        document.getElementById("balls").innerText = "Balls: " + this.balls + "/6"
    }
}

const game = new CricketGame()
