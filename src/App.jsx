import React, { Component } from 'react'
import CardList from './CardList'
import SearchBox from './SearchBox'
import { robots } from './robots';


class App extends Component {
    constructor() {
        super();
        this.state =  {
            robots: robots,
            searchField: '',
        }
    }

    onSearchChange = (e) => {
        this.setState({ searchField: e.target.value });
        console.log(filteredRobots);
    }

    render() {
        const filteredRobots = this.state.robots.filter(robot => {
            return robot.name.toLowerCase().includes(this.state.searchField.toLowerCase())
        })
        return (
            <main className="tc">
                <h1>RobotFriends</h1>
                <SearchBox searchChange={this.onSearchChange}/>
                <CardList robots={filteredRobots} />
            </main>
        );
    }
};

export default App;