import './index.css';
import {Component} from 'react';

class DigiTimer extends Component
{
    state={
        timeleft:25*60,
        timelimit:25,
        isRunning:false
    }

    onDecrease=()=>{        
            this.setState(prev => {    
                if(prev.timelimit>25) {
                  return{
                    timelimit: prev.timelimit-1,
                    timeleft: (prev.timelimit-1)*60,
                  }       
                } else{
                    return {
                        timelimit: 25,
                        timeleft: 25 * 60
                    }
                }
                
            })
        }

     onIncrease=()=>{
       this.setState(prev => {    
                if(prev.timelimit<40) {
                  return{
                    timelimit: prev.timelimit+1,
                    timeleft: (prev.timelimit+1)*60,
                  }       
                } else{
                    return {
                        timelimit: 40,
                        timeleft: 40 * 60
                    }
                }
                
            })
        } 

    onReset=()=>{
        clearInterval(this.timerId);
        this.setState({ 
            timeleft:25*60,
            timelimit:25,
            isRunning:false})
    }   

    startTimer=()=>{
        const {isRunning} = this.state;
        if(isRunning)
        {
            clearInterval(this.timerId);
            this.setState({isRunning:false})
        }
        else{
            this.timerId=setInterval(this.tick,1000);
            this.setState({isRunning:true})
        }
    }

    tick=()=>{
        this.setState(prev => {
            if(prev.timeleft=== 0)
            {
                clearInterval(this.timerId);
                return {isRunning:false}
            }
                return {timeleft:prev.timeleft-1}
        })
    }

    formatTime = () =>
    {
        const {timeleft} = this.state;
        const minutes = Math.floor(timeleft/60);
        const seconds = timeleft%60;
        const formattedMinutes = minutes<10? `0${minutes}`:minutes;
        const formattedSeconds = seconds<10? `0${seconds}`:seconds;
        return `${formattedMinutes}:${formattedSeconds}`;
    }
    
    render()
    {
        const {isRunning} = this.state;
        return(
            <div className="container">
                <h1 className='head1'>Digital Timer</h1>
                <div className='overall'>

                    <div className="glow timercontainer">
                        <h1>{this.formatTime()}</h1>
                        <p>{isRunning?"Running":"Paused"}</p>
                    </div>

                    <div className='buttoncontainer'>
                        <div className="buttons">
                            <button className="Controlbuttons" onClick={this.startTimer}>{isRunning?"Stop":"Start"}</button>
                            <button className="Controlbuttons" onClick={this.onReset}>Reset</button>
                        </div>
                        <h3 className='head3'>Set Timer Limit</h3>
                        <p className='timerpara'>Minimum Time Limit 25 mins <br/> Maximum Time Limit is 40 mins</p>
                        <div className="buttons">
                            <button className="Valuebuttons" onClick={this.onDecrease}>-</button>
                            <h1 className='head4'>{this.state.timelimit}</h1>
                            <button className="Valuebuttons" onClick={this.onIncrease}>+</button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}

export default DigiTimer;