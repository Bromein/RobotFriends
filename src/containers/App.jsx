import React, { Component } from 'react'
import CardList from '../components/CardList'
import SearchBox from '../components/SearchBox'
import Scroll from '../components/Scroll'
// import { robots } from './robots';
import './App.css';




class App extends Component {
    constructor() {
        super();
        this.state =  {
            robots: [],
            searchField: '',
        }
    }

    componentDidMount() {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(users => this.setState({ robots: users }));        
    }

    onSearchChange = (e) => {
        this.setState({ searchField: e.target.value });
        console.log(filteredRobots);
    }

    render() {
        const { robots, searchField } = this.state;
        const filteredRobots = robots.filter(robot => {
            return robot.name.toLowerCase().includes(searchField.toLowerCase())
        })

        if (!robots.length) {
            return <h1 className="tc">Loading...</h1>
        } else {
            return (
                <main className="tc">
                    <h1 className="f1">RobotFriends</h1>
                    <SearchBox searchChange={this.onSearchChange}/>
                    <Scroll>
                        <CardList robots={filteredRobots} />
                    </Scroll>
                </main>
            );
        }
    }
};

export default App;