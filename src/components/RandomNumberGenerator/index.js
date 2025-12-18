import './index.css'
import {Component} from 'react'

class RandomNumberGenerator extends Component {
  state = {num: 0}

  onGennum = () => {
    const randomNum = Math.ceil(Math.random() * 100)
    this.setState({
      num: randomNum,
    })
  }

  render() {
    const {num} = this.state
    return (
      <div>
        <div>
          <h1>Random Number</h1>
          <p>Generate a random number in the range of 0 to 100</p>
          <button type="button" className="" onClick={this.onGennum}>
            Generate
          </button>
          <p>{num}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator
